import {
  checkRateLimit,
  getClientIpHash,
  jsonResponse,
  timingSafeEqual,
  writeAuditRecord,
} from '../../server-shared/security';
import { Env } from '../../server-shared/types';

interface ExportRow {
  lead_id: string;
  receipt_number: number | null;
  name: string;
  email: string;
  signup_type: string;
  payment_status: string;
  amount_ngn: number;
  paystack_reference: string;
  plan_slug: string;
  referral_code: string;
  referred_by_code: string;
  verified_at: string;
  registered_at: string;
}

function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  // Neutralize spreadsheet formula injection
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

function formatReceipt(num: number | null): string {
  if (!num || !Number.isFinite(num) || num < 1) return '';
  return `#${String(Math.floor(num)).padStart(4, '0')}`;
}

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse(
      { success: false, error: 'Database binding (DB) is not configured.', code: 'DB_UNCONFIGURED' },
      503
    );
  }

  if (!env.EXPORT_SECRET || env.EXPORT_SECRET.trim().length < 16) {
    return jsonResponse(
      {
        success: false,
        error: 'Private export secret is not configured on the server.',
        code: 'EXPORT_UNCONFIGURED',
      },
      503
    );
  }

  const ipHash = await getClientIpHash(request);
  const rate = await checkRateLimit(env.DB, `export:${ipHash}`, 10, 600);
  if (!rate.allowed) {
    return jsonResponse(
      {
        success: false,
        error: 'Too many export requests. Please wait a few minutes.',
        code: 'RATE_LIMITED',
      },
      429,
      { 'Retry-After': String(Math.max(1, rate.resetAt - Math.floor(Date.now() / 1000))) }
    );
  }

  const authHeader = request.headers.get('authorization');
  const url = new URL(request.url);
  const providedKey = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : (url.searchParams.get('key') || '').trim();

  if (!providedKey || !timingSafeEqual(providedKey, env.EXPORT_SECRET.trim())) {
    return jsonResponse({ success: false, error: 'Unauthorized export request.', code: 'UNAUTHORIZED' }, 401);
  }

  const query = `
    SELECT
      l.id AS lead_id,
      COALESCE(r.receipt_number, l.receipt_number) AS receipt_number,
      l.name,
      l.email,
      COALESCE(
        CASE WHEN r.status = 'paid' THEN 'paid_deposit'
             WHEN r.status = 'pending' THEN 'pending_deposit'
             WHEN r.status = 'failed' THEN 'failed_deposit'
             WHEN r.status = 'refunded' THEN 'refunded_deposit'
             ELSE NULL END,
        ps.commitment_type,
        'free_waitlist'
      ) AS signup_type,
      COALESCE(r.status, 'waitlist') AS payment_status,
      CASE WHEN r.status = 'paid' THEN CAST(r.amount_kobo / 100 AS INTEGER) ELSE 0 END AS amount_ngn,
      COALESCE(r.paystack_reference, '') AS paystack_reference,
      COALESCE(r.plan_slug, ps.plan_slug, 'growth') AS plan_slug,
      l.referral_code,
      COALESCE(l.referred_by_code, '') AS referred_by_code,
      COALESCE(r.verified_at, '') AS verified_at,
      l.created_at AS registered_at
    FROM leads l
    LEFT JOIN reservations r ON r.id = (
      SELECT r2.id FROM reservations r2
      WHERE r2.lead_id = l.id
      ORDER BY (CASE WHEN r2.status = 'paid' THEN 0 ELSE 1 END), r2.created_at DESC
      LIMIT 1
    )
    LEFT JOIN plan_selections ps ON ps.id = (
      SELECT ps2.id FROM plan_selections ps2
      WHERE ps2.lead_id = l.id
      ORDER BY ps2.created_at DESC
      LIMIT 1
    )
    ORDER BY COALESCE(r.receipt_number, l.receipt_number, 0) DESC, l.created_at DESC
  `;

  const res = await env.DB.prepare(query).all<ExportRow>();
  const rows = res.results || [];

  const header = [
    'Receipt Number',
    'Name',
    'Email',
    'Type',
    'Payment Status',
    'Amount NGN',
    'Paystack Reference',
    'Plan',
    'Referral Code',
    'Referred By',
    'Verified At',
    'Registered At',
  ].join(',');

  const lines = rows.map((row) =>
    [
      escapeCsvCell(formatReceipt(row.receipt_number)),
      escapeCsvCell(row.name),
      escapeCsvCell(row.email),
      escapeCsvCell(row.signup_type),
      escapeCsvCell(row.payment_status),
      escapeCsvCell(row.amount_ngn),
      escapeCsvCell(row.paystack_reference),
      escapeCsvCell(row.plan_slug),
      escapeCsvCell(row.referral_code),
      escapeCsvCell(row.referred_by_code),
      escapeCsvCell(row.verified_at),
      escapeCsvCell(row.registered_at),
    ].join(',')
  );

  const csvBody = `${header}\n${lines.join('\n')}\n`;
  const dateStamp = new Date().toISOString().slice(0, 10);

  await writeAuditRecord(env.DB, {
    actor: 'founder_export',
    action: 'founder_csv_exported',
    entityType: 'export',
    entityId: `csv_${dateStamp}`,
    details: { rowCount: rows.length },
    ipHash,
  });

  return new Response(csvBody, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="tatashi-signups-${dateStamp}.csv"`,
      'Cache-Control': 'no-store, private',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use GET.' }, 405, { Allow: 'GET' });
}
