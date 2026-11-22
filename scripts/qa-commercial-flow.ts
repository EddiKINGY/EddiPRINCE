/**
 * End-to-End QA Verification Suite for Tatashi Market Commercial Validation API
 * Executes real Cloudflare Pages Functions against an in-memory SQLite D1 adapter
 * initialized from migrations/0001_commercial_validation.sql.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import type { D1Database, D1PreparedStatement, Env } from '../server-shared/types';
import { onRequestPost as leadsPost } from '../functions/api/leads';
import { onRequestPost as reservationsPost } from '../functions/api/reservations';
import { onRequestPost as payInitPost } from '../functions/api/payments/initialize';
import { onRequestPost as payWebhookPost } from '../functions/api/payments/webhook';
import { onRequestGet as payVerifyGet } from '../functions/api/payments/verify';
import { onRequestGet as adminAuthGet, onRequestPost as adminAuthPost } from '../functions/api/admin/auth';
import { onRequestGet as adminMetricsGet, onRequestPost as adminMetricsPost } from '../functions/api/admin/metrics';
import { onRequestPost as eventsPost } from '../functions/api/events';

const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { DatabaseSync } = require('node:sqlite') as {
  DatabaseSync: new (path: string) => {
    exec: (sql: string) => void;
    prepare: (sql: string) => {
      get: (...params: unknown[]) => unknown;
      all: (...params: unknown[]) => unknown[];
      run: (...params: unknown[]) => { changes: number; lastInsertRowid: number };
    };
  };
};

function createD1FromSqlite(migrationSql: string): D1Database {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(migrationSql);

  const makeStatement = (query: string, boundValues: unknown[] = []): D1PreparedStatement => ({
    bind(...values: unknown[]) {
      return makeStatement(query, values);
    },
    async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
      const stmt = sqlite.prepare(query);
      const row = stmt.get(...boundValues) as Record<string, unknown> | undefined;
      if (!row) return null;
      if (colName) return (row[colName] as T) ?? null;
      return row as T;
    },
    async run() {
      const stmt = sqlite.prepare(query);
      const res = stmt.run(...boundValues);
      return {
        results: [],
        success: true,
        meta: {
          changes: Number(res.changes || 0),
          last_row_id: Number(res.lastInsertRowid || 0),
        },
      };
    },
    async all<T = Record<string, unknown>>() {
      const stmt = sqlite.prepare(query);
      const rows = stmt.all(...boundValues) as T[];
      return {
        results: rows,
        success: true,
        meta: {},
      };
    },
  });

  return {
    prepare(query: string) {
      return makeStatement(query);
    },
    async batch(statements: D1PreparedStatement[]) {
      const out = [];
      for (const s of statements) {
        out.push(await s.run());
      }
      return out;
    },
    async exec(query: string) {
      sqlite.exec(query);
      return {};
    },
  };
}

async function computeHmacSha512Hex(secret: string, body: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-512' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(body));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function runQaSuite() {
  const migrationPath = path.resolve(process.cwd(), 'migrations/0001_commercial_validation.sql');
  const migrationSql = fs.readFileSync(migrationPath, 'utf8');
  const db = createD1FromSqlite(migrationSql);

  const env: Env = {
    DB: db,
    PAYSTACK_SECRET_KEY: 'sk_test_tatashi_qa_secret_key_12345',
    RESEND_API_KEY: 're_test_qa_key',
    RESEND_FROM_EMAIL: 'Tatashi Market <updates@eddiprince.com>',
    TURNSTILE_SECRET_KEY: 'turnstile_test_secret',
    ADMIN_PASSCODE: 'FounderSecret#2026',
    ADMIN_JWT_SECRET: '0123456789abcdef0123456789abcdef',
    APP_BASE_URL: 'https://eddiprince.com',
  };

  const sentEmails: { to: string[]; subject: string; text: string }[] = [];
  const paystackStatuses = new Map<string, 'success' | 'failed'>();

  // Mock external Paystack, Resend, and Turnstile HTTP calls
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

    if (url.includes('challenges.cloudflare.com/turnstile')) {
      const bodyStr = String(init?.body || '');
      const ok = bodyStr.includes('valid-turnstile-token');
      return new Response(JSON.stringify({ success: ok }), { status: 200 });
    }

    if (url === 'https://api.resend.com/emails') {
      const payload = JSON.parse(String(init?.body || '{}')) as {
        to: string[];
        subject: string;
        text: string;
      };
      sentEmails.push(payload);
      return new Response(JSON.stringify({ id: `email_${sentEmails.length}` }), { status: 200 });
    }

    if (url === 'https://api.paystack.co/transaction/initialize') {
      const payload = JSON.parse(String(init?.body || '{}')) as {
        reference: string;
        amount: number;
      };
      assert.equal(payload.amount, 200000, 'Paystack init must enforce 200000 kobo (₦2,000)');
      return new Response(
        JSON.stringify({
          status: true,
          message: 'Authorization URL created',
          data: {
            authorization_url: `https://checkout.paystack.com/${payload.reference}`,
            access_code: `acc_${payload.reference}`,
            reference: payload.reference,
          },
        }),
        { status: 200 }
      );
    }

    if (url.startsWith('https://api.paystack.co/transaction/verify/')) {
      const ref = decodeURIComponent(url.split('/').pop() || '');
      const status = paystackStatuses.get(ref) || 'success';
      return new Response(
        JSON.stringify({
          status: true,
          message: 'Verification successful',
          data: {
            id: 9001,
            status,
            amount: 200000,
            currency: 'NGN',
            reference: ref,
          },
        }),
        { status: 200 }
      );
    }

    throw new Error(`Unexpected external fetch URL in QA suite: ${url}`);
  }) as typeof fetch;

  const jsonPost = (urlPath: string, payload: unknown, ip = '197.210.1.10') =>
    new Request(`https://eddiprince.com${urlPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': ip,
      },
      body: JSON.stringify(payload),
    });

  // 1. Track funnel events
  for (const evt of ['landing_view', 'tatashi_view', 'pricing_view', 'plan_selected', 'early_access_started', 'referral_clicked']) {
    const res = await eventsPost({
      request: jsonPost('/api/events', { eventName: evt, sessionId: 'sess_qa_1', path: '/pricing', planSlug: 'growth' }),
      env,
    });
    assert.equal(res.status, 200, `Event ${evt} should succeed`);
  }

  // 2. Reject invalid email
  const badEmailRes = await leadsPost({
    request: jsonPost('/api/leads', {
      name: 'Ada Obi',
      email: 'not-an-email',
      planSlug: 'starter',
      turnstileToken: 'valid-turnstile-token',
    }),
    env,
  });
  assert.equal(badEmailRes.status, 400, 'Invalid email must be rejected');

  // 3. Reject invalid Turnstile token
  const badBotRes = await leadsPost({
    request: jsonPost('/api/leads', {
      name: 'Ada Obi',
      email: 'ada@example.com',
      planSlug: 'starter',
      turnstileToken: 'bad-token',
    }),
    env,
  });
  assert.equal(badBotRes.status, 403, 'Bad Turnstile token must be rejected');

  // 4. Register Lead A (Free Waitlist) + check email + unique referral code
  const leadARes = await leadsPost({
    request: jsonPost('/api/leads', {
      name: 'Ada Obi',
      email: 'ada@example.com',
      businessName: 'Obi Fabrics',
      planSlug: 'starter',
      commitmentType: 'free_waitlist',
      turnstileToken: 'valid-turnstile-token',
    }),
    env,
  });
  assert.equal(leadARes.status, 200);
  const leadAData = (await leadARes.json()) as {
    success: boolean;
    leadId: string;
    referralCode: string;
    emailSent: boolean;
  };
  assert.equal(leadAData.success, true);
  assert.ok(leadAData.referralCode.startsWith('TAT-'));
  assert.equal(leadAData.emailSent, true, 'Welcome email must be sent on free registration');

  // 5. Duplicate email handling + self-referral blocking
  const dupEmailSelfRefRes = await leadsPost({
    request: jsonPost('/api/leads', {
      name: 'Ada Obi',
      email: 'ADA@example.com',
      planSlug: 'growth',
      commitmentType: 'free_waitlist',
      referralCode: leadAData.referralCode,
      turnstileToken: 'valid-turnstile-token',
    }),
    env,
  });
  assert.equal(dupEmailSelfRefRes.status, 200);
  const dupData = (await dupEmailSelfRefRes.json()) as {
    leadId: string;
    isExistingLead: boolean;
    referralStatus: string;
    referralCode: string;
  };
  assert.equal(dupData.isExistingLead, true);
  assert.equal(dupData.leadId, leadAData.leadId, 'Duplicate email must reuse existing lead ID');
  assert.equal(dupData.referralCode, leadAData.referralCode);
  assert.equal(dupData.referralStatus, 'self_referral_blocked', 'Self-referral must be blocked');

  // 6. Register Lead B referred by Lead A (Paid Reservation)
  const leadBRes = await leadsPost({
    request: jsonPost('/api/leads', {
      name: 'Musa Bello',
      email: 'musa@example.com',
      businessName: 'Bello Logistics',
      planSlug: 'business',
      commitmentType: 'paid_reservation',
      referralCode: leadAData.referralCode,
      turnstileToken: 'valid-turnstile-token',
    }, '197.210.1.11'),
    env,
  });
  assert.equal(leadBRes.status, 200);
  const leadBData = (await leadBRes.json()) as {
    leadId: string;
    planSelectionId: string;
    referralStatus: string;
    referralCode: string;
  };
  assert.equal(leadBData.referralStatus, 'attributed');

  // 7. Create Reservation requires termsAccepted=true for paid
  const missingTermsRes = await reservationsPost({
    request: jsonPost('/api/reservations', {
      leadId: leadBData.leadId,
      planSelectionId: leadBData.planSelectionId,
      planSlug: 'business',
      commitmentType: 'paid_reservation',
      termsAccepted: false,
    }),
    env,
  });
  assert.equal(missingTermsRes.status, 400);

  const resCreateResp = await reservationsPost({
    request: jsonPost('/api/reservations', {
      leadId: leadBData.leadId,
      planSelectionId: leadBData.planSelectionId,
      planSlug: 'business',
      commitmentType: 'paid_reservation',
      termsAccepted: true,
    }),
    env,
  });
  assert.equal(resCreateResp.status, 200);
  const resCreateData = (await resCreateResp.json()) as {
    reservationId: string;
    amountNgn: number;
    amountKobo: number;
    paystackReference: string;
  };
  assert.equal(resCreateData.amountNgn, 2000);
  assert.equal(resCreateData.amountKobo, 200000);

  // 8. Initialize Paystack payment + verify idempotency
  const init1 = await payInitPost({
    request: jsonPost('/api/payments/initialize', { reservationId: resCreateData.reservationId }),
    env,
  });
  assert.equal(init1.status, 200);
  const init1Data = (await init1.json()) as { reference: string; authorizationUrl: string };
  assert.ok(init1Data.authorizationUrl.includes(init1Data.reference));

  const init2 = await payInitPost({
    request: jsonPost('/api/payments/initialize', { reservationId: resCreateData.reservationId }),
    env,
  });
  assert.equal(init2.status, 200);
  const init2Data = (await init2.json()) as { idempotent?: boolean; reference: string };
  assert.equal(init2Data.idempotent, true);
  assert.equal(init2Data.reference, init1Data.reference);

  // 9. Reject invalid webhook signature
  const badWebhook = await payWebhookPost({
    request: new Request('https://eddiprince.com/api/payments/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-paystack-signature': 'tampered' },
      body: JSON.stringify({ event: 'charge.success', data: { reference: init1Data.reference, amount: 200000, currency: 'NGN' } }),
    }),
    env,
  });
  assert.equal(badWebhook.status, 401, 'Tampered Paystack signature must be rejected');

  // 10. Simulate payment failure via signed webhook first
  const failPayload = JSON.stringify({
    event: 'charge.failed',
    data: { id: 777, reference: init1Data.reference, status: 'failed', amount: 200000, currency: 'NGN' },
  });
  const failSig = await computeHmacSha512Hex(env.PAYSTACK_SECRET_KEY!, failPayload);
  const failWebhook = await payWebhookPost({
    request: new Request('https://eddiprince.com/api/payments/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-paystack-signature': failSig },
      body: failPayload,
    }),
    env,
  });
  assert.equal(failWebhook.status, 200);
  const failWebhookData = (await failWebhook.json()) as { status: string };
  assert.equal(failWebhookData.status, 'failed');

  // 11. Simulate payment retry succeeding and verified via GET /api/payments/verify
  paystackStatuses.set(init1Data.reference, 'success');
  const emailsBeforeVerify = sentEmails.length;
  const verifyRes = await payVerifyGet({
    request: new Request(`https://eddiprince.com/api/payments/verify?reference=${encodeURIComponent(init1Data.reference)}`),
    env,
  });
  assert.equal(verifyRes.status, 200);
  const verifyData = (await verifyRes.json()) as {
    verified: boolean;
    status: string;
    amountPaidNgn: number;
    creditNgn: number;
    emailSent: boolean;
  };
  assert.equal(verifyData.verified, true);
  assert.equal(verifyData.status, 'paid');
  assert.equal(verifyData.amountPaidNgn, 2000);
  assert.equal(verifyData.creditNgn, 2000);
  assert.equal(verifyData.emailSent, true);
  assert.equal(sentEmails.length, emailsBeforeVerify + 1, 'Receipt email must be dispatched');

  // 12. Duplicate webhook idempotency (send same charge.success webhook twice)
  const successPayload = JSON.stringify({
    event: 'charge.success',
    data: { id: 888, reference: init1Data.reference, status: 'success', amount: 200000, currency: 'NGN' },
  });
  const successSig = await computeHmacSha512Hex(env.PAYSTACK_SECRET_KEY!, successPayload);
  const wh1 = await payWebhookPost({
    request: new Request('https://eddiprince.com/api/payments/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-paystack-signature': successSig },
      body: successPayload,
    }),
    env,
  });
  assert.equal(wh1.status, 200);
  const wh2 = await payWebhookPost({
    request: new Request('https://eddiprince.com/api/payments/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-paystack-signature': successSig },
      body: successPayload,
    }),
    env,
  });
  assert.equal(wh2.status, 200);
  const wh2Data = (await wh2.json()) as { duplicate: boolean };
  assert.equal(wh2Data.duplicate, true, 'Duplicate webhook must be idempotently ignored');
  assert.equal(sentEmails.length, emailsBeforeVerify + 1, 'Duplicate webhook must NOT send duplicate receipt email');

  // 13. Duplicate paid reservation guard
  const dupPaidRes = await reservationsPost({
    request: jsonPost('/api/reservations', {
      leadId: leadBData.leadId,
      planSlug: 'business',
      commitmentType: 'paid_reservation',
      termsAccepted: true,
    }),
    env,
  });
  assert.equal(dupPaidRes.status, 409, 'Already-paid lead must not create duplicate paid reservation');

  // 14. Admin authentication & authorization
  const authStatusRes = await adminAuthGet({ request: new Request('https://eddiprince.com/api/admin/auth'), env });
  const authStatus = (await authStatusRes.json()) as { configured: boolean };
  assert.equal(authStatus.configured, true);

  const unauthMetrics = await adminMetricsGet({
    request: new Request('https://eddiprince.com/api/admin/metrics'),
    env,
  });
  assert.equal(unauthMetrics.status, 401, 'Admin metrics must reject unauthenticated requests');

  const badLogin = await adminAuthPost({
    request: jsonPost('/api/admin/auth', { passcode: 'wrongpass123' }),
    env,
  });
  assert.equal(badLogin.status, 401);

  const goodLogin = await adminAuthPost({
    request: jsonPost('/api/admin/auth', { passcode: env.ADMIN_PASSCODE }),
    env,
  });
  assert.equal(goodLogin.status, 200);
  const { token } = (await goodLogin.json()) as { token: string };
  assert.ok(token);

  // 15. Update acquisition spend & verify Admin metrics integrity
  const spendPost = await adminMetricsPost({
    request: new Request('https://eddiprince.com/api/admin/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ acquisitionSpendNgn: 10000 }),
    }),
    env,
  });
  assert.equal(spendPost.status, 200);

  const metricsRes = await adminMetricsGet({
    request: new Request('https://eddiprince.com/api/admin/metrics', {
      headers: { Authorization: `Bearer ${token}` },
    }),
    env,
  });
  assert.equal(metricsRes.status, 200);
  const metrics = (await metricsRes.json()) as {
    summary: {
      registrations: number;
      checkoutStarts: number;
      verifiedPayments: number;
      revenueNgn: number;
      cacPerLeadNgn: number;
      cacPerPaidCustomerNgn: number;
    };
    referralPerformance: {
      registeredReferrals: number;
      convertedReferrals: number;
    };
    planDistribution: {
      growth: { count: number };
      business: { count: number };
    };
  };

  assert.equal(metrics.summary.registrations, 2, 'Should count 2 unique leads despite duplicate email');
  assert.equal(metrics.summary.verifiedPayments, 1, 'Should count 1 verified payment');
  assert.equal(metrics.summary.revenueNgn, 2000, 'Verified revenue must equal ₦2,000');
  assert.equal(metrics.summary.cacPerLeadNgn, 5000);
  assert.equal(metrics.summary.cacPerPaidCustomerNgn, 10000);
  assert.equal(metrics.referralPerformance.registeredReferrals, 1);
  assert.equal(metrics.referralPerformance.convertedReferrals, 1);
  assert.equal(metrics.planDistribution.growth.count, 1);
  assert.equal(metrics.planDistribution.business.count, 1);

  console.log('ALL 15 QA COMMERCIAL FLOW CHECKS PASSED.');
}

runQaSuite().catch((err) => {
  console.error('QA SUITE FAILED:', err);
  process.exit(1);
});
