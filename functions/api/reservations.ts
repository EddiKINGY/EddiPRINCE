import {
  CANONICAL_PLANS,
  EARLY_ACCESS_RESERVATION_KOBO,
  EARLY_ACCESS_RESERVATION_NGN,
  RESERVATION_CURRENCY,
} from '../../server-shared/constants';
import { LeadRecord, ReservationRecord } from '../../server-shared/domain';
import {
  checkRateLimit,
  generateId,
  getClientIpHash,
  isValidCommitmentType,
  isValidPlanSlug,
  jsonResponse,
  sanitizeText,
  writeAuditRecord,
} from '../../server-shared/security';
import { Env } from '../../server-shared/types';

interface CreateReservationBody {
  leadId?: string;
  planSelectionId?: string;
  planSlug?: string;
  commitmentType?: string;
  termsAccepted?: boolean;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse(
      { success: false, error: 'Database binding (DB) is not configured.', code: 'DB_UNCONFIGURED' },
      503
    );
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return jsonResponse({ success: false, error: 'Expected application/json.' }, 400);
  }

  let body: CreateReservationBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Malformed JSON body.' }, 400);
  }

  const ipHash = await getClientIpHash(request);
  const rate = await checkRateLimit(env.DB, `reservations:${ipHash}`, 20, 600);
  if (!rate.allowed) {
    return jsonResponse(
      { success: false, error: 'Too many reservation requests. Please try again shortly.', code: 'RATE_LIMITED' },
      429
    );
  }

  const leadId = sanitizeText(body.leadId, 64);
  const planSlug = body.planSlug;
  const commitmentType = body.commitmentType;

  if (!leadId) {
    return jsonResponse({ success: false, error: 'Missing leadId.', code: 'VALIDATION_ERROR' }, 400);
  }

  if (!isValidPlanSlug(planSlug)) {
    return jsonResponse({ success: false, error: 'Invalid plan selected.', code: 'INVALID_PLAN' }, 400);
  }

  if (!isValidCommitmentType(commitmentType)) {
    return jsonResponse({ success: false, error: 'Invalid commitment type.', code: 'INVALID_COMMITMENT' }, 400);
  }

  const lead = await env.DB.prepare('SELECT * FROM leads WHERE id = ?')
    .bind(leadId)
    .first<LeadRecord>();

  if (!lead) {
    return jsonResponse({ success: false, error: 'Lead record not found.', code: 'LEAD_NOT_FOUND' }, 404);
  }

  const plan = CANONICAL_PLANS[planSlug];
  const now = new Date().toISOString();

  // Ensure valid plan_selection_id exists
  let planSelectionId = sanitizeText(body.planSelectionId, 64);
  if (planSelectionId) {
    const existingSel = await env.DB.prepare('SELECT id FROM plan_selections WHERE id = ? AND lead_id = ?')
      .bind(planSelectionId, leadId)
      .first<{ id: string }>();
    if (!existingSel) planSelectionId = '';
  }

  if (!planSelectionId) {
    planSelectionId = generateId('psel');
    await env.DB.prepare(
      'INSERT INTO plan_selections (id, lead_id, plan_slug, monthly_price_ngn, commitment_type, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    )
      .bind(planSelectionId, leadId, plan.slug, plan.monthlyPriceNgn, commitmentType, now)
      .run();
  }

  if (commitmentType === 'free_waitlist') {
    await writeAuditRecord(env.DB, {
      actor: leadId,
      action: 'free_waitlist_confirmed',
      entityType: 'lead',
      entityId: leadId,
      details: { planSlug: plan.slug },
      ipHash,
    });

    return jsonResponse({
      success: true,
      mode: 'free_waitlist',
      leadId: lead.id,
      planSlug: plan.slug,
      referralCode: lead.referral_code,
      amountNgn: 0,
      status: 'waitlisted',
    });
  }

  // Paid reservation requires explicit terms acceptance
  if (body.termsAccepted !== true) {
    return jsonResponse(
      {
        success: false,
        error: 'You must accept the early-access reservation and refund terms before proceeding.',
        code: 'TERMS_REQUIRED',
      },
      400
    );
  }

  // Prevent duplicate paid reservations for same lead
  const existingPaid = await env.DB.prepare(
    "SELECT * FROM reservations WHERE lead_id = ? AND status = 'paid' LIMIT 1"
  )
    .bind(leadId)
    .first<ReservationRecord>();

  if (existingPaid) {
    return jsonResponse(
      {
        success: false,
        error: 'This email already has a verified early-access reservation.',
        code: 'ALREADY_PAID',
        reference: existingPaid.paystack_reference,
      },
      409
    );
  }

  // Reuse recent pending reservation or create a new authoritative one
  const reservationId = generateId('res');
  const randomSuffix = generateId('x').slice(2, 10).toUpperCase();
  const paystackReference = `TATASHI-${Date.now()}-${randomSuffix}`;

  await env.DB.prepare(
    "INSERT INTO reservations (id, lead_id, plan_selection_id, plan_slug, amount_kobo, currency, status, paystack_reference, credit_applied, terms_accepted_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, 0, ?, ?, ?)"
  )
    .bind(
      reservationId,
      leadId,
      planSelectionId,
      plan.slug,
      EARLY_ACCESS_RESERVATION_KOBO,
      RESERVATION_CURRENCY,
      paystackReference,
      now,
      now,
      now
    )
    .run();

  await writeAuditRecord(env.DB, {
    actor: leadId,
    action: 'reservation_created',
    entityType: 'reservation',
    entityId: reservationId,
    details: {
      planSlug: plan.slug,
      amountKobo: EARLY_ACCESS_RESERVATION_KOBO,
      paystackReference,
    },
    ipHash,
  });

  return jsonResponse({
    success: true,
    mode: 'paid_reservation',
    reservationId,
    leadId: lead.id,
    planSlug: plan.slug,
    amountKobo: EARLY_ACCESS_RESERVATION_KOBO,
    amountNgn: EARLY_ACCESS_RESERVATION_NGN,
    currency: RESERVATION_CURRENCY,
    status: 'pending',
    paystackReference,
  });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
}
