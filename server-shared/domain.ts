import {
  ALLOWED_FUNNEL_EVENTS,
  CANONICAL_PLANS,
  EARLY_ACCESS_RESERVATION_KOBO,
  RESERVATION_CURRENCY,
} from './constants';
import { sendEarlyAccessConfirmationEmail, sendFounderAlertEmail } from './email';
import { generateId, sha256Hex, writeAuditRecord } from './security';
import { D1Database, Env, PlanSlug } from './types';

export function formatReceiptNumber(num?: number | null): string {
  if (!num || !Number.isFinite(num) || num < 1) return '#0000';
  return `#${String(Math.floor(num)).padStart(4, '0')}`;
}

export async function allocateReceiptNumber(db: D1Database): Promise<number> {
  const now = new Date().toISOString();
  await db
    .prepare(
      "INSERT OR IGNORE INTO receipt_counters (counter_key, last_value, updated_at) VALUES ('tatashi_receipt', 0, ?)"
    )
    .bind(now)
    .run();

  const updated = await db
    .prepare(
      "UPDATE receipt_counters SET last_value = last_value + 1, updated_at = ? WHERE counter_key = 'tatashi_receipt' RETURNING last_value"
    )
    .bind(now)
    .first<{ last_value: number }>();

  return updated?.last_value || 1;
}

export async function recordFunnelEvent(
  db: D1Database,
  params: {
    eventName: string;
    sessionId: string;
    visitorHash?: string;
    path?: string;
    planSlug?: string;
    referralCode?: string;
    metadata?: Record<string, unknown>;
  }
): Promise<boolean> {
  if (!ALLOWED_FUNNEL_EVENTS.has(params.eventName)) {
    return false;
  }
  await db
    .prepare(
      'INSERT INTO funnel_events (id, event_name, session_id, visitor_hash, path, plan_slug, referral_code, metadata_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(
      generateId('evt'),
      params.eventName,
      params.sessionId.slice(0, 64),
      params.visitorHash ? params.visitorHash.slice(0, 64) : null,
      params.path ? params.path.slice(0, 180) : null,
      params.planSlug && params.planSlug in CANONICAL_PLANS ? params.planSlug : null,
      params.referralCode ? params.referralCode.slice(0, 32) : null,
      params.metadata ? JSON.stringify(params.metadata) : null,
      new Date().toISOString()
    )
    .run();
  return true;
}

export interface LeadRecord {
  id: string;
  email: string;
  name: string;
  business_name: string | null;
  phone: string | null;
  referral_code: string;
  referred_by_lead_id: string | null;
  referred_by_code: string | null;
  source: string;
  receipt_number: number | null;
  created_at: string;
  updated_at: string;
}

export interface ReservationRecord {
  id: string;
  lead_id: string;
  plan_selection_id: string;
  plan_slug: PlanSlug;
  amount_kobo: number;
  currency: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  paystack_reference: string | null;
  paystack_access_code: string | null;
  paystack_authorization_url: string | null;
  verified_at: string | null;
  credit_applied: number;
  terms_accepted_at: string;
  confirmation_email_sent_at: string | null;
  receipt_number: number | null;
  created_at: string;
  updated_at: string;
}

export interface SettlePaymentResult {
  reservation: ReservationRecord;
  lead: LeadRecord;
  newlyPaid: boolean;
  duplicateEvent: boolean;
  emailSent: boolean;
}

export async function settlePaidReservation(
  db: D1Database,
  env: Env,
  params: {
    reference: string;
    eventType: string;
    gatewayStatus: string;
    amountKobo: number;
    currency: string;
    idempotencyKey: string;
    rawPayload: string;
    verifiedSignature: boolean;
    originUrl?: string;
    actor: string;
    ipHash?: string;
  }
): Promise<{ ok: true; result: SettlePaymentResult } | { ok: false; status: number; error: string; code: string }> {
  const reservation = await db
    .prepare('SELECT * FROM reservations WHERE paystack_reference = ?')
    .bind(params.reference)
    .first<ReservationRecord>();

  if (!reservation) {
    return {
      ok: false,
      status: 404,
      error: 'Reservation reference not found.',
      code: 'RESERVATION_NOT_FOUND',
    };
  }

  const lead = await db
    .prepare('SELECT * FROM leads WHERE id = ?')
    .bind(reservation.lead_id)
    .first<LeadRecord>();

  if (!lead) {
    return {
      ok: false,
      status: 404,
      error: 'Associated lead record not found.',
      code: 'LEAD_NOT_FOUND',
    };
  }

  // Idempotency check on payment_events
  const existingEvent = await db
    .prepare('SELECT id FROM payment_events WHERE idempotency_key = ?')
    .bind(params.idempotencyKey)
    .first<{ id: string }>();

  if (existingEvent) {
    return {
      ok: true,
      result: {
        reservation,
        lead,
        newlyPaid: false,
        duplicateEvent: true,
        emailSent: Boolean(reservation.confirmation_email_sent_at),
      },
    };
  }

  const now = new Date().toISOString();
  const payloadHash = await sha256Hex(params.rawPayload);

  // Record the payment event idempotently
  await db
    .prepare(
      'INSERT OR IGNORE INTO payment_events (id, reservation_id, paystack_reference, event_type, gateway_status, amount_kobo, currency, idempotency_key, raw_payload_hash, verified_signature, processed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(
      generateId('pevt'),
      reservation.id,
      params.reference,
      params.eventType,
      params.gatewayStatus,
      params.amountKobo,
      params.currency,
      params.idempotencyKey,
      payloadHash,
      params.verifiedSignature ? 1 : 0,
      now
    )
    .run();

  if (
    params.gatewayStatus !== 'success' ||
    params.amountKobo !== EARLY_ACCESS_RESERVATION_KOBO ||
    params.currency.toUpperCase() !== RESERVATION_CURRENCY
  ) {
    if (reservation.status === 'pending' && params.gatewayStatus === 'failed') {
      await db
        .prepare("UPDATE reservations SET status = 'failed', updated_at = ? WHERE id = ? AND status = 'pending'")
        .bind(now, reservation.id)
        .run();
    }

    await writeAuditRecord(db, {
      actor: params.actor,
      action: 'payment_non_success',
      entityType: 'reservation',
      entityId: reservation.id,
      details: {
        reference: params.reference,
        gatewayStatus: params.gatewayStatus,
        amountKobo: params.amountKobo,
        currency: params.currency,
      },
      ipHash: params.ipHash,
    });

    const refreshed = await db
      .prepare('SELECT * FROM reservations WHERE id = ?')
      .bind(reservation.id)
      .first<ReservationRecord>();

    return {
      ok: true,
      result: {
        reservation: refreshed || reservation,
        lead,
        newlyPaid: false,
        duplicateEvent: false,
        emailSent: false,
      },
    };
  }

  // Atomically transition from pending/failed -> paid (only once)
  const updateRes = await db
    .prepare(
      "UPDATE reservations SET status = 'paid', verified_at = COALESCE(verified_at, ?), updated_at = ? WHERE id = ? AND status != 'paid'"
    )
    .bind(now, now, reservation.id)
    .run();

  const newlyPaid = (updateRes.meta?.changes || 0) > 0;

  let assignedReceiptNumber: number | null = reservation.receipt_number || lead.receipt_number || null;

  if (newlyPaid) {
    if (!assignedReceiptNumber) {
      assignedReceiptNumber = await allocateReceiptNumber(db);
      await db
        .prepare('UPDATE reservations SET receipt_number = COALESCE(receipt_number, ?), updated_at = ? WHERE id = ?')
        .bind(assignedReceiptNumber, now, reservation.id)
        .run();
      await db
        .prepare('UPDATE leads SET receipt_number = COALESCE(receipt_number, ?), updated_at = ? WHERE id = ?')
        .bind(assignedReceiptNumber, now, lead.id)
        .run();
    } else if (!reservation.receipt_number) {
      await db
        .prepare('UPDATE reservations SET receipt_number = ?, updated_at = ? WHERE id = ?')
        .bind(assignedReceiptNumber, now, reservation.id)
        .run();
    }

    await recordFunnelEvent(db, {
      eventName: 'reservation_paid',
      sessionId: lead.id,
      visitorHash: lead.id,
      path: '/coming-soon',
      planSlug: reservation.plan_slug,
      referralCode: lead.referred_by_code || undefined,
      metadata: {
        amountKobo: reservation.amount_kobo,
        reference: params.reference,
        receiptNumber: assignedReceiptNumber,
      },
    });

    // Convert referral attribution if this lead was referred by someone else
    if (lead.referred_by_lead_id && lead.referred_by_lead_id !== lead.id) {
      const refRes = await db
        .prepare(
          "UPDATE referrals SET status = 'converted', reservation_id = ?, converted_at = ? WHERE referred_lead_id = ? AND status = 'registered'"
        )
        .bind(reservation.id, now, lead.id)
        .run();

      if ((refRes.meta?.changes || 0) > 0) {
        await recordFunnelEvent(db, {
          eventName: 'referral_converted',
          sessionId: lead.id,
          visitorHash: lead.id,
          path: '/coming-soon',
          planSlug: reservation.plan_slug,
          referralCode: lead.referred_by_code || undefined,
          metadata: { referrerLeadId: lead.referred_by_lead_id },
        });
      }
    }

    await writeAuditRecord(db, {
      actor: params.actor,
      action: 'reservation_payment_verified',
      entityType: 'reservation',
      entityId: reservation.id,
      details: {
        reference: params.reference,
        amountKobo: reservation.amount_kobo,
        planSlug: reservation.plan_slug,
        receiptNumber: assignedReceiptNumber,
      },
      ipHash: params.ipHash,
    });
  }

  let emailSent = Boolean(reservation.confirmation_email_sent_at);
  if (!reservation.confirmation_email_sent_at) {
    const [emailOutcome] = await Promise.all([
      sendEarlyAccessConfirmationEmail(env, {
        to: lead.email,
        name: lead.name,
        planSlug: reservation.plan_slug,
        referralCode: lead.referral_code,
        mode: 'paid_reservation',
        receiptNumber: assignedReceiptNumber || undefined,
        paystackReference: params.reference,
        originUrl: params.originUrl,
      }),
      sendFounderAlertEmail(env, {
        mode: 'paid_reservation',
        receiptNumber: assignedReceiptNumber,
        name: lead.name,
        email: lead.email,
        amountNgn: Math.round(reservation.amount_kobo / 100),
        paystackReference: params.reference,
        referralCode: lead.referral_code,
        referredByCode: lead.referred_by_code,
        originUrl: params.originUrl,
      }),
    ]);

    if (emailOutcome.sent) {
      emailSent = true;
      await db
        .prepare('UPDATE reservations SET confirmation_email_sent_at = ? WHERE id = ?')
        .bind(now, reservation.id)
        .run();
    }
  }

  const finalReservation = await db
    .prepare('SELECT * FROM reservations WHERE id = ?')
    .bind(reservation.id)
    .first<ReservationRecord>();

  return {
    ok: true,
    result: {
      reservation: finalReservation || reservation,
      lead,
      newlyPaid,
      duplicateEvent: false,
      emailSent,
    },
  };
}
