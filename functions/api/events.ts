import { recordFunnelEvent } from '../../server-shared/domain';
import {
  checkRateLimit,
  getClientIpHash,
  jsonResponse,
  sanitizeText,
} from '../../server-shared/security';
import { Env } from '../../server-shared/types';

interface EventBody {
  eventName?: string;
  sessionId?: string;
  path?: string;
  planSlug?: string;
  referralCode?: string;
  metadata?: Record<string, unknown>;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse({ success: false, stored: false, reason: 'DB_UNCONFIGURED' }, 202);
  }

  let body: EventBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Malformed JSON.' }, 400);
  }

  const eventName = sanitizeText(body.eventName, 50);
  const sessionId = sanitizeText(body.sessionId, 64);

  if (!eventName || !sessionId) {
    return jsonResponse({ success: false, error: 'Missing eventName or sessionId.' }, 400);
  }

  const ipHash = await getClientIpHash(request);
  const rate = await checkRateLimit(env.DB, `events:${ipHash}`, 120, 600);
  if (!rate.allowed) {
    return jsonResponse({ success: false, stored: false, code: 'RATE_LIMITED' }, 429);
  }

  const recorded = await recordFunnelEvent(env.DB, {
    eventName,
    sessionId,
    visitorHash: ipHash,
    path: sanitizeText(body.path, 180) || undefined,
    planSlug: sanitizeText(body.planSlug, 32) || undefined,
    referralCode: sanitizeText(body.referralCode, 32).toUpperCase() || undefined,
    metadata: body.metadata && typeof body.metadata === 'object' ? body.metadata : undefined,
  });

  if (!recorded) {
    return jsonResponse({ success: false, error: 'Unsupported eventName.' }, 400);
  }

  return jsonResponse({ success: true, stored: true });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
}
