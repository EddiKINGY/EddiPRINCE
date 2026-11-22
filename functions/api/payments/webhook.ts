import { settlePaidReservation } from '../../../server-shared/domain';
import {
  getClientIpHash,
  jsonResponse,
  verifyPaystackSignature,
} from '../../../server-shared/security';
import { Env } from '../../../server-shared/types';

interface PaystackWebhookPayload {
  event?: string;
  data?: {
    id?: number | string;
    reference?: string;
    status?: string;
    amount?: number;
    currency?: string;
  };
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse({ success: false, error: 'Database not configured.' }, 503);
  }

  if (!env.PAYSTACK_SECRET_KEY) {
    return jsonResponse({ success: false, error: 'Paystack webhook secret not configured.' }, 503);
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-paystack-signature');

  const isValidSig = await verifyPaystackSignature(env.PAYSTACK_SECRET_KEY, rawBody, signature);
  if (!isValidSig) {
    return jsonResponse({ success: false, error: 'Invalid webhook signature.' }, 401);
  }

  let payload: PaystackWebhookPayload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ success: false, error: 'Malformed webhook JSON.' }, 400);
  }

  const eventType = payload.event || '';
  const data = payload.data;
  const reference = data?.reference?.trim();

  if (!eventType || !reference) {
    return jsonResponse({ received: true, ignored: true }, 200);
  }

  if (eventType !== 'charge.success' && eventType !== 'charge.failed') {
    return jsonResponse({ received: true, ignored: true, eventType }, 200);
  }

  const gatewayStatus =
    eventType === 'charge.success' ? data?.status || 'success' : data?.status || 'failed';
  const amountKobo = Number(data?.amount || 0);
  const currency = (data?.currency || 'NGN').toUpperCase();
  const idempotencyKey = `webhook:${eventType}:${reference}:${String(data?.id || '')}`;
  const ipHash = await getClientIpHash(request);

  const outcome = await settlePaidReservation(env.DB, env, {
    reference,
    eventType,
    gatewayStatus,
    amountKobo,
    currency,
    idempotencyKey,
    rawPayload: rawBody,
    verifiedSignature: true,
    originUrl: new URL(request.url).origin,
    actor: 'paystack_webhook',
    ipHash,
  });

  if ('code' in outcome) {
    // Unknown reference shouldn't cause endless retries if malformed, return 200 with note
    return jsonResponse({ received: true, matched: false, code: outcome.code }, 200);
  }

  return jsonResponse({
    received: true,
    matched: true,
    duplicate: outcome.result.duplicateEvent,
    newlyPaid: outcome.result.newlyPaid,
    status: outcome.result.reservation.status,
  });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
}
