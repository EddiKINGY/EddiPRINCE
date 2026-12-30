import { CANONICAL_PLANS } from '../../server-shared/constants';
import { allocateReceiptNumber, LeadRecord, recordFunnelEvent } from '../../server-shared/domain';
import { sendEarlyAccessConfirmationEmail, sendFounderAlertEmail } from '../../server-shared/email';
import {
  checkRateLimit,
  generateId,
  generateReferralCode,
  getClientIpHash,
  isValidCommitmentType,
  isValidEmail,
  isValidPlanSlug,
  jsonResponse,
  sanitizeText,
  verifyTurnstileToken,
  writeAuditRecord,
} from '../../server-shared/security';
import { CommitmentType, Env } from '../../server-shared/types';

interface CreateLeadBody {
  name?: string;
  email?: string;
  businessName?: string;
  phone?: string;
  planSlug?: string;
  commitmentType?: string;
  referralCode?: string;
  source?: string;
  sessionId?: string;
  turnstileToken?: string;
  _gotcha?: string;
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

  let body: CreateLeadBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Malformed JSON body.' }, 400);
  }

  // Honeypot trap
  if (body._gotcha && body._gotcha.trim().length > 0) {
    return jsonResponse({ success: true, leadId: 'lead_filtered', referralCode: 'TAT-000-0000' }, 200);
  }

  const ipHash = await getClientIpHash(request);
  const rate = await checkRateLimit(env.DB, `leads:${ipHash}`, 15, 600);
  if (!rate.allowed) {
    return jsonResponse(
      {
        success: false,
        error: 'Too many registration attempts. Please wait a few minutes and try again.',
        code: 'RATE_LIMITED',
      },
      429,
      { 'Retry-After': String(Math.max(1, rate.resetAt - Math.floor(Date.now() / 1000))) }
    );
  }

  const turnstile = await verifyTurnstileToken(env.TURNSTILE_SECRET_KEY, body.turnstileToken, request);
  if (!turnstile.ok) {
    return jsonResponse(
      { success: false, error: turnstile.reason || 'Bot verification failed.', code: 'TURNSTILE_FAILED' },
      403
    );
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 254).toLowerCase();
  const businessName = sanitizeText(body.businessName, 120) || null;
  const phone = sanitizeText(body.phone, 40) || null;
  const planSlug = body.planSlug;
  const commitmentType: CommitmentType = isValidCommitmentType(body.commitmentType)
    ? body.commitmentType
    : 'free_waitlist';
  const submittedRefCode = sanitizeText(body.referralCode, 32).toUpperCase() || null;
  const source = sanitizeText(body.source, 60) || 'early_access';
  const sessionId = sanitizeText(body.sessionId, 64) || generateId('sess');

  if (name.length < 2) {
    return jsonResponse(
      { success: false, error: 'Please enter your name (at least 2 characters).', code: 'VALIDATION_ERROR' },
      400
    );
  }

  if (!isValidEmail(email)) {
    return jsonResponse(
      { success: false, error: 'Please enter a valid email address.', code: 'INVALID_EMAIL' },
      400
    );
  }

  if (!isValidPlanSlug(planSlug)) {
    return jsonResponse(
      { success: false, error: 'Please select a valid plan (Starter, Growth, or Business).', code: 'INVALID_PLAN' },
      400
    );
  }

  const plan = CANONICAL_PLANS[planSlug];
  const now = new Date().toISOString();
  const originUrl = new URL(request.url).origin;

  const existingLead = await env.DB.prepare('SELECT * FROM leads WHERE email = ?')
    .bind(email)
    .first<LeadRecord>();

  let leadId: string;
  let ownReferralCode: string;
  let receiptNumber: number | null = null;
  let referredByCodeForAlert: string | null = null;
  let isExistingLead = false;
  let referralStatus: 'none' | 'attributed' | 'self_referral_blocked' | 'duplicate_referral_blocked' | 'invalid_code' =
    'none';

  if (existingLead) {
    isExistingLead = true;
    leadId = existingLead.id;
    ownReferralCode = existingLead.referral_code;
    receiptNumber = existingLead.receipt_number || null;
    referredByCodeForAlert = existingLead.referred_by_code || null;

    await env.DB.prepare(
      'UPDATE leads SET name = ?, business_name = COALESCE(?, business_name), phone = COALESCE(?, phone), turnstile_verified = MAX(turnstile_verified, ?), updated_at = ? WHERE id = ?'
    )
      .bind(name, businessName, phone, turnstile.verified ? 1 : 0, now, leadId)
      .run();

    if (submittedRefCode) {
      if (submittedRefCode === ownReferralCode) {
        referralStatus = 'self_referral_blocked';
        await writeAuditRecord(env.DB, {
          actor: leadId,
          action: 'self_referral_blocked',
          entityType: 'lead',
          entityId: leadId,
          details: { submittedRefCode },
          ipHash,
        });
      } else if (existingLead.referred_by_lead_id) {
        referralStatus = 'duplicate_referral_blocked';
        await writeAuditRecord(env.DB, {
          actor: leadId,
          action: 'duplicate_referral_blocked',
          entityType: 'lead',
          entityId: leadId,
          details: { submittedRefCode, existingReferrerId: existingLead.referred_by_lead_id },
          ipHash,
        });
      } else {
        const referrer = await env.DB.prepare('SELECT id, email, referral_code FROM leads WHERE referral_code = ?')
          .bind(submittedRefCode)
          .first<{ id: string; email: string; referral_code: string }>();

        if (!referrer) {
          referralStatus = 'invalid_code';
        } else if (referrer.id === leadId || referrer.email === email) {
          referralStatus = 'self_referral_blocked';
          await writeAuditRecord(env.DB, {
            actor: leadId,
            action: 'self_referral_blocked',
            entityType: 'lead',
            entityId: leadId,
            details: { submittedRefCode },
            ipHash,
          });
        } else {
          await env.DB.prepare(
            'UPDATE leads SET referred_by_lead_id = ?, referred_by_code = ?, updated_at = ? WHERE id = ? AND referred_by_lead_id IS NULL'
          )
            .bind(referrer.id, referrer.referral_code, now, leadId)
            .run();

          await env.DB.prepare(
            "INSERT OR IGNORE INTO referrals (id, referrer_lead_id, referred_lead_id, referral_code, status, reward_eligible, created_at) VALUES (?, ?, ?, ?, 'registered', 0, ?)"
          )
            .bind(generateId('ref'), referrer.id, leadId, referrer.referral_code, now)
            .run();

          referralStatus = 'attributed';
        }
      }
    }
  } else {
    leadId = generateId('lead');

    // Generate guaranteed unique referral code
    ownReferralCode = generateReferralCode(name);
    for (let attempt = 0; attempt < 5; attempt++) {
      const collision = await env.DB.prepare('SELECT id FROM leads WHERE referral_code = ?')
        .bind(ownReferralCode)
        .first<{ id: string }>();
      if (!collision) break;
      ownReferralCode = generateReferralCode(name);
    }

    let referredByLeadId: string | null = null;
    let referredByCode: string | null = null;

    if (submittedRefCode) {
      if (submittedRefCode === ownReferralCode) {
        referralStatus = 'self_referral_blocked';
      } else {
        const referrer = await env.DB.prepare('SELECT id, email, referral_code FROM leads WHERE referral_code = ?')
          .bind(submittedRefCode)
          .first<{ id: string; email: string; referral_code: string }>();

        if (!referrer) {
          referralStatus = 'invalid_code';
        } else if (referrer.email === email) {
          referralStatus = 'self_referral_blocked';
          await writeAuditRecord(env.DB, {
            actor: leadId,
            action: 'self_referral_blocked',
            entityType: 'lead',
            entityId: leadId,
            details: { submittedRefCode },
            ipHash,
          });
        } else {
          referredByLeadId = referrer.id;
          referredByCode = referrer.referral_code;
          referralStatus = 'attributed';
        }
      }
    }

    if (commitmentType === 'free_waitlist') {
      receiptNumber = await allocateReceiptNumber(env.DB);
    }
    referredByCodeForAlert = referredByCode;

    await env.DB.prepare(
      'INSERT INTO leads (id, email, name, business_name, phone, referral_code, referred_by_lead_id, referred_by_code, source, turnstile_verified, receipt_number, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )
      .bind(
        leadId,
        email,
        name,
        businessName,
        phone,
        ownReferralCode,
        referredByLeadId,
        referredByCode,
        source,
        turnstile.verified ? 1 : 0,
        receiptNumber,
        now,
        now
      )
      .run();

    if (referredByLeadId && referredByCode) {
      await env.DB.prepare(
        "INSERT OR IGNORE INTO referrals (id, referrer_lead_id, referred_lead_id, referral_code, status, reward_eligible, created_at) VALUES (?, ?, ?, ?, 'registered', 0, ?)"
      )
        .bind(generateId('ref'), referredByLeadId, leadId, referredByCode, now)
        .run();
    }
  }

  // Record plan selection hypothesis
  const planSelectionId = generateId('psel');
  await env.DB.prepare(
    'INSERT INTO plan_selections (id, lead_id, plan_slug, monthly_price_ngn, commitment_type, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  )
    .bind(planSelectionId, leadId, plan.slug, plan.monthlyPriceNgn, commitmentType, now)
    .run();

  // Check if lead already has a paid reservation
  const paidRes = await env.DB.prepare(
    "SELECT paystack_reference FROM reservations WHERE lead_id = ? AND status = 'paid' LIMIT 1"
  )
    .bind(leadId)
    .first<{ paystack_reference: string }>();

  if (!isExistingLead) {
    await recordFunnelEvent(env.DB, {
      eventName: 'lead_registered',
      sessionId,
      visitorHash: ipHash,
      path: '/coming-soon',
      planSlug: plan.slug,
      referralCode: submittedRefCode || undefined,
      metadata: { commitmentType, referralStatus },
    });
  }

  await writeAuditRecord(env.DB, {
    actor: leadId,
    action: isExistingLead ? 'lead_updated_selection' : 'lead_registered',
    entityType: 'lead',
    entityId: leadId,
    details: {
      planSlug: plan.slug,
      commitmentType,
      referralStatus,
      isExistingLead,
    },
    ipHash,
  });

  // If an existing unnumbered lead chooses free waitlist, allocate a receipt number now
  if (commitmentType === 'free_waitlist' && !receiptNumber) {
    receiptNumber = await allocateReceiptNumber(env.DB);
    await env.DB.prepare('UPDATE leads SET receipt_number = COALESCE(receipt_number, ?), updated_at = ? WHERE id = ?')
      .bind(receiptNumber, now, leadId)
      .run();
  }

  // For free waitlist registrations (new leads only), dispatch welcome + founder alert emails now
  // Paid deposits trigger founder alert strictly on verified payment settlement
  let emailSent = false;
  if (commitmentType === 'free_waitlist' && !isExistingLead) {
    const [mailRes] = await Promise.all([
      sendEarlyAccessConfirmationEmail(env, {
        to: email,
        name,
        planSlug: plan.slug,
        referralCode: ownReferralCode,
        mode: 'free_waitlist',
        receiptNumber: receiptNumber || undefined,
        originUrl,
      }),
      sendFounderAlertEmail(env, {
        mode: 'free_waitlist',
        receiptNumber,
        name,
        email,
        amountNgn: 0,
        referralCode: ownReferralCode,
        referredByCode: referredByCodeForAlert,
        originUrl,
      }),
    ]);
    emailSent = mailRes.sent;
  }

  return jsonResponse({
    success: true,
    leadId,
    planSelectionId,
    planSlug: plan.slug,
    monthlyPriceNgn: plan.monthlyPriceNgn,
    referralCode: ownReferralCode,
    receiptNumber: receiptNumber || undefined,
    isExistingLead,
    hasPaidReservation: Boolean(paidRes),
    paidReference: paidRes?.paystack_reference || null,
    referralStatus,
    emailSent,
  });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
}
