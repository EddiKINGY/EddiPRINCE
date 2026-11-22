import { ALLOWED_FUNNEL_EVENTS, CANONICAL_PLANS } from '../../../server-shared/constants';
import {
  getAdminSigningSecret,
  getClientIpHash,
  jsonResponse,
  verifyAdminToken,
  writeAuditRecord,
} from '../../../server-shared/security';
import { Env, PlanSlug } from '../../../server-shared/types';

async function requireAdmin(request: Request, env: Env): Promise<Response | null> {
  if (!env.DB) {
    return jsonResponse({ success: false, error: 'Database binding (DB) not configured.' }, 503);
  }
  const secret = await getAdminSigningSecret(env.DB, env);
  const authorized = await verifyAdminToken(secret, request.headers.get('authorization'));
  if (!authorized) {
    return jsonResponse({ success: false, error: 'Unauthorized. Admin authentication required.' }, 401);
  }
  return null;
}

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  const authError = await requireAdmin(request, env);
  if (authError) return authError;
  const db = env.DB!;

  const visitorsRow = await db
    .prepare("SELECT COUNT(DISTINCT COALESCE(visitor_hash, session_id)) AS cnt FROM funnel_events")
    .first<{ cnt: number }>();

  const registrationsRow = await db
    .prepare('SELECT COUNT(*) AS cnt FROM leads')
    .first<{ cnt: number }>();

  const checkoutStartsRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM reservations")
    .first<{ cnt: number }>();

  const checkoutEventsRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM funnel_events WHERE event_name = 'checkout_started'")
    .first<{ cnt: number }>();

  const paidStatsRow = await db
    .prepare("SELECT COUNT(*) AS cnt, COALESCE(SUM(amount_kobo), 0) AS total_kobo FROM reservations WHERE status = 'paid'")
    .first<{ cnt: number; total_kobo: number }>();

  const failedResRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM reservations WHERE status = 'failed'")
    .first<{ cnt: number }>();

  const planRows = await db
    .prepare(
      `SELECT p.plan_slug, COUNT(*) AS cnt
       FROM plan_selections p
       INNER JOIN (
         SELECT lead_id, MAX(created_at) AS latest_at
         FROM plan_selections
         GROUP BY lead_id
       ) latest ON p.lead_id = latest.lead_id AND p.created_at = latest.latest_at
       GROUP BY p.plan_slug`
    )
    .all<{ plan_slug: PlanSlug; cnt: number }>();

  const commitmentRows = await db
    .prepare(
      `SELECT p.commitment_type, COUNT(*) AS cnt
       FROM plan_selections p
       INNER JOIN (
         SELECT lead_id, MAX(created_at) AS latest_at
         FROM plan_selections
         GROUP BY lead_id
       ) latest ON p.lead_id = latest.lead_id AND p.created_at = latest.latest_at
       GROUP BY p.commitment_type`
    )
    .all<{ commitment_type: string; cnt: number }>();

  const eventCountRows = await db
    .prepare('SELECT event_name, COUNT(*) AS cnt FROM funnel_events GROUP BY event_name')
    .all<{ event_name: string; cnt: number }>();

  const referralAggRow = await db
    .prepare(
      `SELECT
        COUNT(*) AS total_referrals,
        SUM(CASE WHEN status = 'converted' THEN 1 ELSE 0 END) AS converted_referrals
       FROM referrals`
    )
    .first<{ total_referrals: number; converted_referrals: number | null }>();

  const topReferrers = await db
    .prepare(
      `SELECT
        l.referral_code,
        l.name,
        COUNT(r.id) AS total_referred,
        SUM(CASE WHEN r.status = 'converted' THEN 1 ELSE 0 END) AS converted_count
       FROM referrals r
       INNER JOIN leads l ON l.id = r.referrer_lead_id
       GROUP BY l.id, l.referral_code, l.name
       ORDER BY converted_count DESC, total_referred DESC
       LIMIT 10`
    )
    .all<{
      referral_code: string;
      name: string;
      total_referred: number;
      converted_count: number | null;
    }>();

  const recentLeads = await db
    .prepare(
      `SELECT
        l.id,
        l.name,
        l.email,
        l.business_name,
        l.referral_code,
        l.referred_by_code,
        l.created_at,
        (SELECT plan_slug FROM plan_selections ps WHERE ps.lead_id = l.id ORDER BY ps.created_at DESC LIMIT 1) AS plan_slug,
        (SELECT commitment_type FROM plan_selections ps WHERE ps.lead_id = l.id ORDER BY ps.created_at DESC LIMIT 1) AS commitment_type,
        (SELECT status FROM reservations r WHERE r.lead_id = l.id ORDER BY r.created_at DESC LIMIT 1) AS reservation_status
       FROM leads l
       ORDER BY l.created_at DESC
       LIMIT 25`
    )
    .all();

  const recentReservations = await db
    .prepare(
      `SELECT
        r.id,
        r.paystack_reference,
        r.plan_slug,
        r.amount_kobo,
        r.currency,
        r.status,
        r.verified_at,
        r.created_at,
        l.name AS lead_name,
        l.email AS lead_email
       FROM reservations r
       INNER JOIN leads l ON l.id = r.lead_id
       ORDER BY r.created_at DESC
       LIMIT 25`
    )
    .all();

  const spendRow = await db
    .prepare('SELECT config_value, updated_at FROM admin_config WHERE config_key = ?')
    .bind('acquisition_spend_ngn')
    .first<{ config_value: string; updated_at: string }>();

  const uniqueVisitors = Number(visitorsRow?.cnt || 0);
  const registrations = Number(registrationsRow?.cnt || 0);
  const checkoutStarts = Math.max(Number(checkoutStartsRow?.cnt || 0), Number(checkoutEventsRow?.cnt || 0));
  const verifiedPayments = Number(paidStatsRow?.cnt || 0);
  const revenueNgn = Math.round(Number(paidStatsRow?.total_kobo || 0) / 100);

  const planDistribution: Record<PlanSlug, { count: number; label: string; monthlyPriceNgn: number }> = {
    starter: { count: 0, label: CANONICAL_PLANS.starter.name, monthlyPriceNgn: CANONICAL_PLANS.starter.monthlyPriceNgn },
    growth: { count: 0, label: CANONICAL_PLANS.growth.name, monthlyPriceNgn: CANONICAL_PLANS.growth.monthlyPriceNgn },
    business: { count: 0, label: CANONICAL_PLANS.business.name, monthlyPriceNgn: CANONICAL_PLANS.business.monthlyPriceNgn },
  };
  for (const row of planRows.results || []) {
    if (row.plan_slug in planDistribution) {
      planDistribution[row.plan_slug].count = Number(row.cnt || 0);
    }
  }

  const commitmentDistribution = {
    free_waitlist: 0,
    paid_reservation: 0,
  };
  for (const row of commitmentRows.results || []) {
    if (row.commitment_type === 'free_waitlist') commitmentDistribution.free_waitlist = Number(row.cnt || 0);
    if (row.commitment_type === 'paid_reservation') commitmentDistribution.paid_reservation = Number(row.cnt || 0);
  }

  const eventCounts: Record<string, number> = {};
  for (const evtName of ALLOWED_FUNNEL_EVENTS) {
    eventCounts[evtName] = 0;
  }
  for (const row of eventCountRows.results || []) {
    eventCounts[row.event_name] = Number(row.cnt || 0);
  }

  const acquisitionSpendNgn = spendRow?.config_value !== undefined ? Number(spendRow.config_value) : null;
  const cacPerLeadNgn =
    acquisitionSpendNgn !== null && registrations > 0 ? Math.round(acquisitionSpendNgn / registrations) : null;
  const cacPerPaidCustomerNgn =
    acquisitionSpendNgn !== null && verifiedPayments > 0 ? Math.round(acquisitionSpendNgn / verifiedPayments) : null;

  const pct = (num: number, den: number): number | null =>
    den > 0 ? Number(((num / den) * 100).toFixed(2)) : null;

  return jsonResponse({
    success: true,
    generatedAt: new Date().toISOString(),
    summary: {
      uniqueVisitors,
      registrations,
      checkoutStarts,
      verifiedPayments,
      failedPayments: Number(failedResRow?.cnt || 0),
      revenueNgn,
      acquisitionSpendNgn,
      acquisitionSpendUpdatedAt: spendRow?.updated_at || null,
      cacPerLeadNgn,
      cacPerPaidCustomerNgn,
    },
    conversionRates: {
      visitorToRegistrationPct: pct(registrations, uniqueVisitors),
      registrationToCheckoutPct: pct(checkoutStarts, registrations),
      checkoutToPaidPct: pct(verifiedPayments, checkoutStarts),
      registrationToPaidPct: pct(verifiedPayments, registrations),
      visitorToPaidPct: pct(verifiedPayments, uniqueVisitors),
    },
    planDistribution,
    commitmentDistribution,
    referralPerformance: {
      clicks: eventCounts.referral_clicked || 0,
      registeredReferrals: Number(referralAggRow?.total_referrals || 0),
      convertedReferrals: Number(referralAggRow?.converted_referrals || 0),
      conversionPct: pct(
        Number(referralAggRow?.converted_referrals || 0),
        Number(referralAggRow?.total_referrals || 0)
      ),
      topReferrers: (topReferrers.results || []).map((r) => ({
        referralCode: r.referral_code,
        name: r.name,
        totalReferred: Number(r.total_referred || 0),
        convertedCount: Number(r.converted_count || 0),
      })),
    },
    eventCounts,
    recentLeads: recentLeads.results || [],
    recentReservations: recentReservations.results || [],
  });
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  const authError = await requireAdmin(request, env);
  if (authError) return authError;
  const db = env.DB!;

  let body: { acquisitionSpendNgn?: number | null };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Malformed JSON body.' }, 400);
  }

  const rawSpend = body.acquisitionSpendNgn;
  if (rawSpend !== null && (typeof rawSpend !== 'number' || !Number.isFinite(rawSpend) || rawSpend < 0)) {
    return jsonResponse({ success: false, error: 'Acquisition spend must be a non-negative number.' }, 400);
  }

  const now = new Date().toISOString();
  if (rawSpend === null) {
    await db.prepare('DELETE FROM admin_config WHERE config_key = ?').bind('acquisition_spend_ngn').run();
  } else {
    await db
      .prepare(
        'INSERT INTO admin_config (config_key, config_value, updated_at) VALUES (?, ?, ?) ON CONFLICT(config_key) DO UPDATE SET config_value = excluded.config_value, updated_at = excluded.updated_at'
      )
      .bind('acquisition_spend_ngn', String(Math.round(rawSpend)), now)
      .run();
  }

  const ipHash = await getClientIpHash(request);
  await writeAuditRecord(db, {
    actor: 'founder_admin',
    action: 'acquisition_spend_updated',
    entityType: 'admin_config',
    entityId: 'acquisition_spend_ngn',
    details: { acquisitionSpendNgn: rawSpend },
    ipHash,
  });

  return jsonResponse({ success: true, acquisitionSpendNgn: rawSpend, updatedAt: now });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' });
}
