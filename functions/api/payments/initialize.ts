import {
  EARLY_ACCESS_RESERVATION_KOBO,
  RESERVATION_CURRENCY,
} from '../../../server-shared/constants';
import { LeadRecord, ReservationRecord, recordFunnelEvent } from '../../../server-shared/domain';
import {
  checkRateLimit,
  getClientIpHash,
  jsonResponse,
  sanitizeText,
  writeAuditRecord,
} from '../../../server-shared/security';
import { Env } from '../../../server-shared/types';

interface InitializePaymentBody {
  reservationId?: string;
  sessionId?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse(
      { success: false, error: 'Database binding (DB) is not configured.', code: 'DB_UNCONFIGURED' },
      503
    );
  }

  if (!env.PAYSTACK_SECRET_KEY) {
    return jsonResponse(
      {
        success: false,
        error: 'Paystack payment processing is not configured on the server yet. You can still join the free waitlist without payment.',
        code: 'PAYSTACK_UNCONFIGURED',
      },
      503
    );
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return jsonResponse({ success: false, error: 'Expected application/json.' }, 400);
  }

  let body: InitializePaymentBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Malformed JSON body.' }, 400);
  }

  const ipHash = await getClientIpHash(request);
  const rate = await checkRateLimit(env.DB, `pay_init:${ipHash}`, 15, 600);
  if (!rate.allowed) {
    return jsonResponse(
      { success: false, error: 'Too many checkout attempts. Please wait a moment.', code: 'RATE_LIMITED' },
      429
    );
  }

  const reservationId = sanitizeText(body.reservationId, 64);
  const sessionId = sanitizeText(body.sessionId, 64) || reservationId;

  if (!reservationId) {
    return jsonResponse({ success: false, error: 'Missing reservationId.', code: 'VALIDATION_ERROR' }, 400);
  }

  const reservation = await env.DB.prepare('SELECT * FROM reservations WHERE id = ?')
    .bind(reservationId)
    .first<ReservationRecord>();

  if (!reservation) {
    return jsonResponse({ success: false, error: 'Reservation not found.', code: 'NOT_FOUND' }, 404);
  }

  if (reservation.status === 'paid') {
    return jsonResponse(
      {
        success: false,
        error: 'This reservation has already been paid and verified.',
        code: 'ALREADY_PAID',
        reference: reservation.paystack_reference,
      },
      409
    );
  }

  const lead = await env.DB.prepare('SELECT * FROM leads WHERE id = ?')
    .bind(reservation.lead_id)
    .first<LeadRecord>();

  if (!lead) {
    return jsonResponse({ success: false, error: 'Lead record not found.', code: 'NOT_FOUND' }, 404);
  }

  // Idempotency: if authorization_url was already issued for this pending reservation, return it directly
  if (
    reservation.status === 'pending' &&
    reservation.paystack_authorization_url &&
    reservation.paystack_access_code &&
    reservation.paystack_reference
  ) {
    return jsonResponse({
      success: true,
      idempotent: true,
      reservationId: reservation.id,
      reference: reservation.paystack_reference,
      accessCode: reservation.paystack_access_code,
      authorizationUrl: reservation.paystack_authorization_url,
      amountKobo: reservation.amount_kobo,
      currency: reservation.currency,
    });
  }

  const origin = (env.APP_BASE_URL || new URL(request.url).origin).replace(/\/$/, '');
  const reference = reservation.paystack_reference || `TATASHI-${Date.now()}-${reservation.id.slice(-6)}`;
  const callbackUrl = `${origin}/coming-soon?reference=${encodeURIComponent(reference)}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
      },
      body: JSON.stringify({
        email: lead.email,
        amount: EARLY_ACCESS_RESERVATION_KOBO,
        currency: RESERVATION_CURRENCY,
        reference,
        callback_url: callbackUrl,
        metadata: {
          reservationId: reservation.id,
          leadId: lead.id,
          planSlug: reservation.plan_slug,
          commitmentType: 'paid_reservation',
        },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const paystackData = (await paystackRes.json()) as {
      status?: boolean;
      message?: string;
      data?: {
        authorization_url?: string;
        access_code?: string;
        reference?: string;
      };
    };

    if (!paystackRes.ok || !paystackData.status || !paystackData.data?.authorization_url) {
      return jsonResponse(
        {
          success: false,
          error: paystackData.message || 'Unable to initialize Paystack checkout.',
          code: 'PAYSTACK_INIT_FAILED',
        },
        502
      );
    }

    const now = new Date().toISOString();
    const authUrl = paystackData.data.authorization_url;
    const accessCode = paystackData.data.access_code || null;
    const finalRef = paystackData.data.reference || reference;

    await env.DB.prepare(
      'UPDATE reservations SET paystack_reference = ?, paystack_access_code = ?, paystack_authorization_url = ?, updated_at = ? WHERE id = ?'
    )
      .bind(finalRef, accessCode, authUrl, now, reservation.id)
      .run();

    await recordFunnelEvent(env.DB, {
      eventName: 'checkout_started',
      sessionId,
      visitorHash: ipHash,
      path: '/coming-soon',
      planSlug: reservation.plan_slug,
      referralCode: lead.referred_by_code || undefined,
      metadata: { reservationId: reservation.id, reference: finalRef },
    });

    await writeAuditRecord(env.DB, {
      actor: lead.id,
      action: 'paystack_checkout_initialized',
      entityType: 'reservation',
      entityId: reservation.id,
      details: { reference: finalRef, amountKobo: EARLY_ACCESS_RESERVATION_KOBO },
      ipHash,
    });

    return jsonResponse({
      success: true,
      reservationId: reservation.id,
      reference: finalRef,
      accessCode,
      authorizationUrl: authUrl,
      amountKobo: EARLY_ACCESS_RESERVATION_KOBO,
      currency: RESERVATION_CURRENCY,
    });
  } catch {
    return jsonResponse(
      {
        success: false,
        error: 'Temporary gateway error initializing checkout. Please retry.',
        code: 'PAYSTACK_UNAVAILABLE',
      },
      504
    );
  }
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
}
