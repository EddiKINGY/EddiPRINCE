import {
  checkRateLimit,
  getAdminSigningSecret,
  getClientIpHash,
  hashPasscode,
  jsonResponse,
  sanitizeText,
  signAdminToken,
  timingSafeEqual,
  verifyPasscodeHash,
  writeAuditRecord,
} from '../../../server-shared/security';
import { Env } from '../../../server-shared/types';

interface AdminAuthBody {
  passcode?: string;
  mode?: 'login' | 'setup';
}

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { env } = context;

  if (env.ADMIN_PASSCODE && env.ADMIN_PASSCODE.trim().length > 0) {
    return jsonResponse({ configured: true, source: 'env' });
  }

  if (!env.DB) {
    return jsonResponse({ configured: false, source: 'unconfigured', dbAvailable: false });
  }

  const stored = await env.DB.prepare('SELECT config_value FROM admin_config WHERE config_key = ?')
    .bind('admin_passcode_hash')
    .first<{ config_value: string }>();

  return jsonResponse({
    configured: Boolean(stored?.config_value),
    source: stored?.config_value ? 'db' : 'unconfigured',
    dbAvailable: true,
  });
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.DB) {
    return jsonResponse(
      { success: false, error: 'Database binding (DB) is not configured.', code: 'DB_UNCONFIGURED' },
      503
    );
  }

  let body: AdminAuthBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ success: false, error: 'Malformed JSON body.' }, 400);
  }

  const ipHash = await getClientIpHash(request);
  const rate = await checkRateLimit(env.DB, `admin_auth:${ipHash}`, 10, 600);
  if (!rate.allowed) {
    return jsonResponse(
      { success: false, error: 'Too many authentication attempts. Please wait 10 minutes.', code: 'RATE_LIMITED' },
      429
    );
  }

  const passcode = sanitizeText(body.passcode, 128);
  if (!passcode || passcode.length < 8) {
    return jsonResponse(
      { success: false, error: 'Passcode must be at least 8 characters.', code: 'VALIDATION_ERROR' },
      400
    );
  }

  const envPasscode = env.ADMIN_PASSCODE?.trim();
  const storedHashRow = await env.DB.prepare('SELECT config_value FROM admin_config WHERE config_key = ?')
    .bind('admin_passcode_hash')
    .first<{ config_value: string }>();

  if (envPasscode) {
    if (!timingSafeEqual(passcode, envPasscode)) {
      await writeAuditRecord(env.DB, {
        actor: 'admin_login',
        action: 'admin_login_failed',
        entityType: 'admin',
        entityId: 'founder_admin',
        ipHash,
      });
      return jsonResponse({ success: false, error: 'Invalid admin passcode.' }, 401);
    }
  } else if (storedHashRow?.config_value) {
    const valid = await verifyPasscodeHash(passcode, storedHashRow.config_value);
    if (!valid) {
      await writeAuditRecord(env.DB, {
        actor: 'admin_login',
        action: 'admin_login_failed',
        entityType: 'admin',
        entityId: 'founder_admin',
        ipHash,
      });
      return jsonResponse({ success: false, error: 'Invalid admin passcode.' }, 401);
    }
  } else {
    // First-run setup flow when neither ADMIN_PASSCODE nor DB hash exists yet
    if (body.mode !== 'setup' || passcode.length < 10) {
      return jsonResponse(
        {
          success: false,
          error: 'Admin passcode is not configured yet. Create an initial passcode (min 10 characters) to claim access.',
          code: 'ADMIN_SETUP_REQUIRED',
        },
        403
      );
    }

    const hash = await hashPasscode(passcode);
    const now = new Date().toISOString();
    const insertRes = await env.DB.prepare(
      'INSERT OR IGNORE INTO admin_config (config_key, config_value, updated_at) VALUES (?, ?, ?)'
    )
      .bind('admin_passcode_hash', hash, now)
      .run();

    if ((insertRes.meta?.changes || 0) === 0) {
      return jsonResponse({ success: false, error: 'Admin passcode already claimed.' }, 409);
    }

    await writeAuditRecord(env.DB, {
      actor: 'admin_setup',
      action: 'admin_passcode_claimed',
      entityType: 'admin',
      entityId: 'founder_admin',
      ipHash,
    });
  }

  const signingSecret = await getAdminSigningSecret(env.DB, env);
  const token = await signAdminToken(signingSecret, 43200);

  await writeAuditRecord(env.DB, {
    actor: 'founder_admin',
    action: 'admin_login_succeeded',
    entityType: 'admin',
    entityId: 'founder_admin',
    ipHash,
  });

  return jsonResponse({
    success: true,
    token,
    expiresInSeconds: 43200,
  });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ success: false, error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' });
}
