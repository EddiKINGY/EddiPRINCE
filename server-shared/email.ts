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

export async function sendEarlyAccessConfirmationEmail(
  env: Env,
  params: {
    to: string;
    name: string;
    planSlug: PlanSlug;
    referralCode: string;
    mode: 'free_waitlist' | 'paid_reservation';
    paystackReference?: string;
    originUrl?: string;
  }
): Promise<TransactionalEmailResult> {
  const apiKey = env.RESEND_API_KEY || env.EMAIL_PROVIDER_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: 'EMAIL_PROVIDER_UNCONFIGURED' };
  }

  const plan = CANONICAL_PLANS[params.planSlug];
  const baseUrl = (env.APP_BASE_URL || params.originUrl || 'https://eddiprince.com').replace(/\/$/, '');
  const referralUrl = `${baseUrl}/early-access?ref=${encodeURIComponent(params.referralCode)}`;
  const fromEmail = env.RESEND_FROM_EMAIL || 'Tatashi Market via EddiPRINCE <updates@eddiprince.com>';

  const isPaid = params.mode === 'paid_reservation';
  const subject = isPaid
    ? `Reservation Confirmed (₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()} Credit) — Tatashi Market`
    : `Early-Access Registration Confirmed — Tatashi Market`;

  const safeName = escapeHtml(params.name);
  const safePlan = escapeHtml(plan.name);
  const safeRefCode = escapeHtml(params.referralCode);
  const safePayRef = params.paystackReference ? escapeHtml(params.paystackReference) : '';

  const text = isPaid
    ? [
        `Hi ${params.name},`,
        '',
        `Your paid early-access reservation for Tatashi Market (${plan.name} plan — ₦${plan.monthlyPriceNgn.toLocaleString()}/month) has been verified.`,
        `Payment Reference: ${params.paystackReference || 'N/A'}`,
        `Reservation Credit: ₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()} (credited toward your first subscription invoice at launch, subject to our reservation & refund terms at ${baseUrl}/terms).`,
        '',
        `Your personal referral code: ${params.referralCode}`,
        `Share link: ${referralUrl}`,
        '',
        'Questions? Reply to davidabbahinnocent@gmail.com.',
        '',
        '— David Innocent (EddiPRINCE)',
      ].join('\n')
    : [
        `Hi ${params.name},`,
        '',
        `You are registered for Tatashi Market early access under the ${plan.name} plan (₦${plan.monthlyPriceNgn.toLocaleString()}/month hypothesis). No payment was charged.`,
        '',
        `Your personal referral code: ${params.referralCode}`,
        `Share link: ${referralUrl}`,
        '',
        `If you later choose to reserve priority onboarding with a ₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()} deposit credited to your first invoice, visit ${baseUrl}/early-access.`,
        '',
        '— David Innocent (EddiPRINCE)',
      ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #171717; max-width: 560px; margin: 0 auto; padding: 24px; line-height: 1.6;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #737373; margin-bottom: 12px;">
        EddiPRINCE &middot; Tatashi Market
      </p>
      <h1 style="font-size: 22px; font-weight: 600; margin: 0 0 16px;">
        ${isPaid ? 'Reservation Verified' : 'Early-Access Registration Confirmed'}
      </h1>
      <p>Hi ${safeName},</p>
      ${
        isPaid
          ? `<p>Your <strong>₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()}</strong> early-access reservation for the <strong>${safePlan}</strong> plan (₦${plan.monthlyPriceNgn.toLocaleString()}/month) has been verified.</p>
             <p style="padding: 12px 14px; background: #f5f5f4; border: 1px solid #e5e5e5; border-radius: 8px; font-family: monospace; font-size: 13px;">
               Reference: ${safePayRef}<br/>
               First-Invoice Credit: ₦${EARLY_ACCESS_RESERVATION_NGN.toLocaleString()}
             </p>
             <p style="font-size: 13px; color: #525252;">This deposit is credited toward your first subscription invoice upon launch and is governed by the refund and reservation terms at <a href="${baseUrl}/terms">${baseUrl}/terms</a>.</p>`
          : `<p>Your early-access registration for Tatashi Market (<strong>${safePlan}</strong> plan — ₦${plan.monthlyPriceNgn.toLocaleString()}/month) is confirmed. No payment has been taken.</p>`
      }
      <div style="margin: 20px 0; padding: 14px; border: 1px solid #e5e5e5; border-radius: 8px;">
        <div style="font-size: 12px; color: #737373; text-transform: uppercase; letter-spacing: 0.06em;">Your Referral Code</div>
        <div style="font-family: monospace; font-size: 16px; font-weight: 600; margin: 4px 0;">${safeRefCode}</div>
        <div style="font-size: 13px; word-break: break-all;">
          <a href="${referralUrl}">${referralUrl}</a>
        </div>
      </div>
      <p style="font-size: 13px; color: #525252;">
        Direct founder contact: <a href="mailto:davidabbahinnocent@gmail.com">davidabbahinnocent@gmail.com</a>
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
