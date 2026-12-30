import { CANONICAL_PLANS, EARLY_ACCESS_RESERVATION_NGN } from './constants';
import { Env, PlanSlug } from './types';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface TransactionalEmailResult {
  sent: boolean;
  reason?: string;
  messageId?: string;
}

function formatReceiptTag(receiptNumber?: number | null): string {
  if (!receiptNumber || !Number.isFinite(receiptNumber) || receiptNumber < 1) return '';
  return `#${String(Math.floor(receiptNumber)).padStart(4, '0')}`;
}

export async function sendEarlyAccessConfirmationEmail(
  env: Env,
  params: {
    to: string;
    name: string;
    planSlug: PlanSlug;
    referralCode: string;
    mode: 'free_waitlist' | 'paid_reservation';
    receiptNumber?: number;
    paystackReference?: string;
    originUrl?: string;
  }
): Promise<TransactionalEmailResult> {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: 'EMAIL_PROVIDER_UNCONFIGURED' };
  }

  const plan = CANONICAL_PLANS[params.planSlug];
  const baseUrl = (env.APP_BASE_URL || params.originUrl || 'https://eddiprince.com').replace(/\/$/, '');
  const referralUrl = `${baseUrl}/coming-soon?ref=${encodeURIComponent(params.referralCode)}`;
  const fromEmail = env.RESEND_FROM_EMAIL || 'Tatashi Market <updates@eddiprince.com>';
  const receiptTag = formatReceiptTag(params.receiptNumber);

  const isPaid = params.mode === 'paid_reservation';
  const subject = isPaid
    ? `Receipt ${receiptTag ? `${receiptTag} · ` : ''}₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()} Deposit Verified — Tatashi Market`
    : `Receipt ${receiptTag ? `${receiptTag} · ` : ''}Early-Access Waitlist Confirmed — Tatashi Market`;

  const safeName = escapeHtml(params.name);
  const safePlan = escapeHtml(plan.name);
  const safeRefCode = escapeHtml(params.referralCode);
  const safePayRef = params.paystackReference ? escapeHtml(params.paystackReference) : '';
  const safeReceiptTag = escapeHtml(receiptTag);

  const text = isPaid
    ? [
        `Hi ${params.name},`,
        '',
        `Your paid early-access reservation for Tatashi Market${receiptTag ? ` (Receipt ${receiptTag})` : ''} has been verified.`,
        `Payment Reference: ${params.paystackReference || 'N/A'}`,
        `Reservation Credit: ₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()} (credited toward your first subscription invoice at launch, subject to our reservation & refund terms at ${baseUrl}/coming-soon).`,
        '',
        `Your personal referral code: ${params.referralCode}`,
        `Share link: ${referralUrl}`,
        '',
        'Questions? Reply to davidabbahinnocent@gmail.com.',
        '',
        '— David Abbah Innocent (EddiPRINCE)',
      ].join('\n')
    : [
        `Hi ${params.name},`,
        '',
        `You are registered for Tatashi Market early access${receiptTag ? ` (Receipt ${receiptTag})` : ''}. No payment was charged.`,
        '',
        `Your personal referral code: ${params.referralCode}`,
        `Share link: ${referralUrl}`,
        '',
        `If you later choose to reserve priority onboarding with a ₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()} deposit credited to your first invoice, visit ${baseUrl}/coming-soon.`,
        '',
        '— David Abbah Innocent (EddiPRINCE)',
      ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #09090b; max-width: 560px; margin: 0 auto; padding: 24px; line-height: 1.6;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #71717a; margin-bottom: 12px;">
        EddiPRINCE &middot; Tatashi Market${safeReceiptTag ? ` &middot; ${safeReceiptTag}` : ''}
      </p>
      <h1 style="font-size: 22px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 16px;">
        ${isPaid ? 'Deposit Verified' : 'Waitlist Spot Confirmed'}
      </h1>
      <p>Hi ${safeName},</p>
      ${
        isPaid
          ? `<p>Your <strong>₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()}</strong> refundable early-access deposit (${safePlan} reference) has been verified.</p>
             <p style="padding: 12px 14px; background: #f4f4f5; border: 2px solid #09090b; font-family: monospace; font-size: 13px;">
               ${safeReceiptTag ? `Receipt: ${safeReceiptTag}<br/>` : ''}
               Reference: ${safePayRef}<br/>
               First-Invoice Credit: ₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()}
             </p>
             <p style="font-size: 13px; color: #52525b;">This deposit is credited toward your first subscription invoice upon launch and is governed by the terms on <a href="${baseUrl}/coming-soon" style="color: #09090b;">${baseUrl}/coming-soon</a>.</p>`
          : `<p>Your early-access waitlist spot for Tatashi Market is confirmed${safeReceiptTag ? ` under receipt <strong>${safeReceiptTag}</strong>` : ''}. No payment has been taken.</p>`
      }
      <div style="margin: 20px 0; padding: 14px; border: 1px solid #d4d4d8;">
        <div style="font-size: 11px; color: #71717a; text-transform: uppercase; letter-spacing: 0.08em;">Your Referral Code</div>
        <div style="font-family: monospace; font-size: 16px; font-weight: 700; margin: 4px 0;">${safeRefCode}</div>
        <div style="font-size: 13px; word-break: break-all;">
          <a href="${referralUrl}" style="color: #09090b;">${referralUrl}</a>
        </div>
      </div>
      <p style="font-size: 13px; color: #52525b;">
        Direct founder contact: <a href="mailto:davidabbahinnocent@gmail.com" style="color: #09090b;">davidabbahinnocent@gmail.com</a>
      </p>
    </div>
  `.trim();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [params.to],
        reply_to: env.CONTACT_EMAIL || 'davidabbahinnocent@gmail.com',
        subject,
        text,
        html,
      }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return { sent: false, reason: `RESEND_HTTP_${res.status}` };
    }
    const data = (await res.json()) as { id?: string };
    return { sent: true, messageId: data.id };
  } catch {
    return { sent: false, reason: 'RESEND_NETWORK_ERROR' };
  }
}

export async function sendFounderAlertEmail(
  env: Env,
  params: {
    mode: 'free_waitlist' | 'paid_reservation';
    receiptNumber?: number | null;
    name: string;
    email: string;
    amountNgn: number;
    paystackReference?: string;
    referralCode: string;
    referredByCode?: string | null;
    originUrl?: string;
  }
): Promise<TransactionalEmailResult> {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: 'EMAIL_PROVIDER_UNCONFIGURED' };
  }

  const founderEmail = env.CONTACT_EMAIL || 'davidabbahinnocent@gmail.com';
  const fromEmail = env.RESEND_FROM_EMAIL || 'Tatashi Market <updates@eddiprince.com>';
  const baseUrl = (env.APP_BASE_URL || params.originUrl || 'https://eddiprince.com').replace(/\/$/, '');
  const receiptTag = formatReceiptTag(params.receiptNumber) || 'UNNUMBERED';
  const isPaid = params.mode === 'paid_reservation';
  const timestamp = new Date().toISOString();

  // Only included in founder's private alert email when EXPORT_SECRET is configured
  const privateExportUrl = env.EXPORT_SECRET
    ? `${baseUrl}/api/export?key=${encodeURIComponent(env.EXPORT_SECRET)}`
    : '';

  const subject = isPaid
    ? `[Tatashi ${receiptTag}] ₦${params.amountNgn.toLocaleString()} Paid — ${params.name}`
    : `[Tatashi ${receiptTag}] New Waitlist — ${params.name}`;

  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeReceiptTag = escapeHtml(receiptTag);
  const safeRefCode = escapeHtml(params.referralCode);
  const safePayRef = params.paystackReference ? escapeHtml(params.paystackReference) : 'N/A';
  const safeReferredBy = params.referredByCode ? escapeHtml(params.referredByCode) : 'None';
  const safeTimestamp = escapeHtml(timestamp);
  const safeExportUrl = privateExportUrl ? escapeHtml(privateExportUrl) : '';

  const text = [
    isPaid ? `New VERIFIED ₦${params.amountNgn.toLocaleString()} deposit` : 'New free waitlist signup',
    '',
    `Receipt: ${receiptTag}`,
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    `Type: ${isPaid ? 'Paid Deposit (Verified)' : 'Free Waitlist'}`,
    `Amount: ₦${params.amountNgn.toLocaleString()}`,
    `Paystack Ref: ${params.paystackReference || 'N/A'}`,
    `Referral Code: ${params.referralCode}`,
    `Referred By: ${params.referredByCode || 'None'}`,
    `Timestamp (UTC): ${timestamp}`,
    ...(privateExportUrl ? ['', `Download full CSV export (keep private): ${privateExportUrl}`] : []),
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #09090b; max-width: 560px; margin: 0 auto; padding: 24px; line-height: 1.55;">
      <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #71717a; margin: 0 0 8px;">
        EddiPRINCE &middot; Founder Alert
      </p>
      <h1 style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 16px;">
        ${isPaid ? `Verified ₦${params.amountNgn.toLocaleString()} Deposit` : 'New Waitlist Signup'} &middot; ${safeReceiptTag}
      </h1>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; border: 2px solid #09090b;">
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; color: #71717a; width: 130px;">Receipt</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; font-family: monospace; font-weight: 700;">${safeReceiptTag}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; color: #71717a;">Name</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; font-weight: 600;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; color: #71717a;">Email</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7;"><a href="mailto:${safeEmail}" style="color: #09090b;">${safeEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; color: #71717a;">Amount</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; font-family: monospace; font-weight: 700;">₦${params.amountNgn.toLocaleString()}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; color: #71717a;">Reference</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; font-family: monospace;">${safePayRef}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; color: #71717a;">Referral Code</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7; font-family: monospace;">${safeRefCode} (from: ${safeReferredBy})</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; color: #71717a;">Time (UTC)</td>
          <td style="padding: 8px 12px; font-family: monospace;">${safeTimestamp}</td>
        </tr>
      </table>
      ${
        safeExportUrl
          ? `<p style="margin-top: 18px; font-size: 13px;">
               <a href="${safeExportUrl}" style="display: inline-block; padding: 10px 16px; background: #09090b; color: #ffffff; text-decoration: none; font-weight: 700;">Download Full CSV Export</a>
             </p>
             <p style="font-size: 11px; color: #71717a; margin-top: 8px;">Keep this export link private. It grants read-only access to all collected signups.</p>`
          : ''
      }
    </div>
  `.trim();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [founderEmail],
        reply_to: params.email,
        subject,
        text,
        html,
      }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return { sent: false, reason: `RESEND_HTTP_${res.status}` };
    }
    const data = (await res.json()) as { id?: string };
    return { sent: true, messageId: data.id };
  } catch {
    return { sent: false, reason: 'RESEND_NETWORK_ERROR' };
  }
}
