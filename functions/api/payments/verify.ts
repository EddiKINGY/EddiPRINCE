import { CANONICAL_PLANS, EARLY_ACCESS_RESERVATION_NGN } from '../../../server-shared/constants';
import { LeadRecord, ReservationRecord, settlePaidReservation } from '../../../server-shared/domain';
import { getClientIpHash, jsonResponse, sanitizeText } from '../../../server-shared/security';
import { Env } from '../../../server-shared/types';

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse({ success: false, error: 'Database not configured.' }, 503);
  }

  const url = new URL(request.url);
  const reference = sanitizeText(url.searchParams.get('reference') || url.searchParams.get('trxref'), 120);

  if (!reference) {
    return jsonResponse({ success: false, error: 'Missing transaction reference.' }, 400);
  }

  const reservation = await env.DB.prepare('SELECT * FROM reservations WHERE paystack_reference = ?')
    .bind(reference)
    .first<ReservationRecord>();

  if (!reservation) {
    return jsonResponse(
      { success: false, error: 'Reservation reference not found.', code: 'RESERVATION_NOT_FOUND' },
      404
    );
  }

  const lead = await env.DB.prepare('SELECT * FROM leads WHERE id = ?')
    .bind(reservation.lead_id)
    .first<LeadRecord>();

  if (!lead) {
    return jsonResponse({ success: false, error: 'Lead record not found.' }, 404);
  }

  const plan = CANONICAL_PLANS[reservation.plan_slug];

  // If already verified paid in D1 (e.g. via webhook), return authoritative verified receipt directly
  if (reservation.status === 'paid') {
    return jsonResponse({
      success: true,
      verified: true,
      status: 'paid',
      reference: reservation.paystack_reference,
      planSlug: reservation.plan_slug,
      planName: plan.name,
      monthlyPriceNgn: plan.monthlyPriceNgn,
      amountPaidNgn: Math.round(reservation.amount_kobo / 100),
      creditNgn: EARLY_ACCESS_RESERVATION_NGN,
      verifiedAt: reservation.verified_at,
      referralCode: lead.referral_code,
      leadName: lead.name,
      leadEmail: lead.email,
      receiptNumber: reservation.receipt_number || lead.receipt_number || undefined,
      emailSent: Boolean(reservation.confirmation_email_sent_at),
    });
  }

  if (!env.PAYSTACK_SECRET_KEY) {
    return jsonResponse(
      {
        success: false,
        verified: false,
        status: reservation.status,
        error: 'Paystack verification secret is not configured on the server.',
        code: 'PAYSTACK_UNCONFIGURED',
      },
      503
    );
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
        },
        signal: controller.signal,
      }
    );
    clearTimeout(timeoutId);

    const rawText = await verifyRes.text();
    let verifyData: {
      status?: boolean;
      message?: string;
      data?: {
        id?: number | string;
        status?: string;
        amount?: number;
        currency?: string;
        reference?: string;
      };
    };

    try {
      verifyData = JSON.parse(rawText);
    } catch {
      return jsonResponse({ success: false, error: 'Invalid response from payment gateway.' }, 502);
    }

    if (!verifyRes.ok || !verifyData.status || !verifyData.data) {
      return jsonResponse(
        {
          success: false,
          verified: false,
          status: reservation.status,
          error: verifyData.message || 'Unable to verify transaction with Paystack.',
          code: 'VERIFY_FAILED',
        },
        502
      );
    }

    const gatewayStatus = (verifyData.data.status || 'pending').toLowerCase();
    const amountKobo = Number(verifyData.data.amount || 0);
    const currency = (verifyData.data.currency || 'NGN').toUpperCase();
    const ipHash = await getClientIpHash(request);

    const settled = await settlePaidReservation(env.DB, env, {
      reference,
      eventType: `verify.${gatewayStatus}`,
      gatewayStatus,
      amountKobo,
      currency,
      idempotencyKey: `verify:${reference}:${gatewayStatus}`,
      rawPayload: rawText,
      verifiedSignature: true,
      originUrl: url.origin,
      actor: 'paystack_verify',
      ipHash,
    });

    if ('error' in settled) {
      return jsonResponse({ success: false, error: settled.error }, settled.status);
    }

    const finalStatus = settled.result.reservation.status;
    const isVerifiedPaid = finalStatus === 'paid';

    return jsonResponse({
      success: isVerifiedPaid,
      verified: isVerifiedPaid,
      status: finalStatus,
      gatewayStatus,
      reference: settled.result.reservation.paystack_reference,
      planSlug: reservation.plan_slug,
      planName: plan.name,
      monthlyPriceNgn: plan.monthlyPriceNgn,
      amountPaidNgn: isVerifiedPaid ? Math.round(settled.result.reservation.amount_kobo / 100) : 0,
      creditNgn: EARLY_ACCESS_RESERVATION_NGN,
      verifiedAt: settled.result.reservation.verified_at,
      referralCode: lead.referral_code,
      leadName: lead.name,
      leadEmail: lead.email,
      receiptNumber:
        settled.result.reservation.receipt_number || lead.receipt_number || undefined,
      emailSent: settled.result.emailSent,
    });
  } catch {
    return jsonResponse(
      {
        success: false,
        verified: false,
        status: reservation.status,
        error: 'Payment verification timed out. Please refresh to check status.',
        code: 'VERIFY_TIMEOUT',
      },
      504
    );
  }
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use GET.' }, 405, { Allow: 'GET' });
}
