import { CANONICAL_PLANS } from './constants';
import { CommitmentType, D1Database, Env, PlanSlug } from './types';

export function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

export function isValidEmail(val: string): boolean {
  const trimmed = val.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(trimmed);
}

export function isValidPlanSlug(val: unknown): val is PlanSlug {
  return typeof val === 'string' && val in CANONICAL_PLANS;
}

export function isValidCommitmentType(val: unknown): val is CommitmentType {
  return val === 'free_waitlist' || val === 'paid_reservation';
}

export function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
  }
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return `${prefix}_${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')}`;
}

export function generateReferralCode(name: string): string {
  const cleanPrefix = name
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4)
    .padEnd(3, 'T');
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < bytes.length; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `TAT-${cleanPrefix}-${suffix}`;
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function getClientIpHash(request: Request): Promise<string> {
  const rawIp =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local';
  const digest = await sha256Hex(`tatashi-ip:${rawIp}`);
  return digest.slice(0, 24);
}

export function timingSafeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  const len = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < len; i++) {
    const ba = i < aBytes.length ? aBytes[i] : 0;
    const bb = i < bBytes.length ? bBytes[i] : 0;
    diff |= ba ^ bb;
  }
  return diff === 0;
}

export async function verifyPaystackSignature(
  secretKey: string,
  rawBody: string,
  signatureHeader: string | null
): Promise<boolean> {
  if (!secretKey || !signatureHeader) return false;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secretKey),
    { name: 'HMAC', hash: 'SHA-512' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(rawBody));
  const computedHex = Array.from(new Uint8Array(sigBuffer), (b) =>
    b.toString(16).padStart(2, '0')
  ).join('');
  return timingSafeEqual(computedHex.toLowerCase(), signatureHeader.trim().toLowerCase());
}

export async function verifyTurnstileToken(
  secretKey: string | undefined,
  token: string | undefined,
  request: Request
): Promise<{ ok: boolean; verified: boolean; reason?: string }> {
  if (!secretKey) {
    // Turnstile not provisioned in current environment
    return { ok: true, verified: false };
  }

  if (!token || token.trim().length < 10) {
    return { ok: false, verified: false, reason: 'Please complete the human verification check.' };
  }

  try {
    const remoteIp = request.headers.get('cf-connecting-ip') || undefined;
    const form = new URLSearchParams();
    form.set('secret', secretKey);
    form.set('response', token.trim());
    if (remoteIp) form.set('remoteip', remoteIp);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return { ok: false, verified: false, reason: 'Verification service unavailable.' };
    }

    const json = (await res.json()) as { success?: boolean };
    if (!json.success) {
      return { ok: false, verified: false, reason: 'Bot verification failed. Please retry.' };
    }

    return { ok: true, verified: true };
  } catch {
    return { ok: false, verified: false, reason: 'Could not verify Turnstile token.' };
  }
}

export async function checkRateLimit(
  db: D1Database,
  rateKey: string,
  maxRequests: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const nowSec = Math.floor(Date.now() / 1000);
  const existing = await db
    .prepare('SELECT count, window_start FROM rate_limits WHERE rate_key = ?')
    .bind(rateKey)
    .first<{ count: number; window_start: number }>();

  if (!existing || nowSec - existing.window_start >= windowSeconds) {
    await db
      .prepare(
        'INSERT INTO rate_limits (rate_key, count, window_start) VALUES (?, 1, ?) ON CONFLICT(rate_key) DO UPDATE SET count = 1, window_start = excluded.window_start'
      )
      .bind(rateKey, nowSec)
      .run();
    return { allowed: true, remaining: maxRequests - 1, resetAt: nowSec + windowSeconds };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: existing.window_start + windowSeconds,
    };
  }

  await db
    .prepare('UPDATE rate_limits SET count = count + 1 WHERE rate_key = ?')
    .bind(rateKey)
    .run();

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - (existing.count + 1)),
    resetAt: existing.window_start + windowSeconds,
  };
}

export async function writeAuditRecord(
  db: D1Database,
  params: {
    actor: string;
    action: string;
    entityType: string;
    entityId: string;
    details?: Record<string, unknown>;
    ipHash?: string;
  }
): Promise<void> {
  await db
    .prepare(
      'INSERT INTO audit_records (id, actor, action, entity_type, entity_id, details_json, ip_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(
      generateId('aud'),
      params.actor,
      params.action,
      params.entityType,
      params.entityId,
      params.details ? JSON.stringify(params.details) : null,
      params.ipHash || null,
      new Date().toISOString()
    )
    .run();
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function hashPasscode(passcode: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passcode),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  const saltHex = Array.from(salt, (b) => b.toString(16).padStart(2, '0')).join('');
  const hashHex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
  return `pbkdf2_sha256:100000:${saltHex}:${hashHex}`;
}

export async function verifyPasscodeHash(passcode: string, stored: string): Promise<boolean> {
  const parts = stored.split(':');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2_sha256') return false;
  const iterations = Number(parts[1]);
  const saltHex = parts[2];
  const expectedHex = parts[3];
  if (!iterations || !saltHex || !expectedHex) return false;

  const salt = new Uint8Array(saltHex.length / 2);
  for (let i = 0; i < salt.length; i++) {
    salt[i] = parseInt(saltHex.slice(i * 2, i * 2 + 2), 16);
  }

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passcode),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  const actualHex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
  return timingSafeEqual(actualHex, expectedHex);
}

export async function getAdminSigningSecret(db: D1Database, env: Env): Promise<string> {
  if (env.ADMIN_JWT_SECRET && env.ADMIN_JWT_SECRET.trim().length >= 16) {
    return env.ADMIN_JWT_SECRET.trim();
  }
  const existing = await db
    .prepare('SELECT config_value FROM admin_config WHERE config_key = ?')
    .bind('admin_jwt_secret')
    .first<{ config_value: string }>();

  if (existing?.config_value) {
    return existing.config_value;
  }

  const randomBytes = new Uint8Array(32);
  crypto.getRandomValues(randomBytes);
  const generated = Array.from(randomBytes, (b) => b.toString(16).padStart(2, '0')).join('');
  const now = new Date().toISOString();
  await db
    .prepare(
      'INSERT OR IGNORE INTO admin_config (config_key, config_value, updated_at) VALUES (?, ?, ?)'
    )
    .bind('admin_jwt_secret', generated, now)
    .run();

  const persisted = await db
    .prepare('SELECT config_value FROM admin_config WHERE config_key = ?')
    .bind('admin_jwt_secret')
    .first<{ config_value: string }>();
  return persisted?.config_value || generated;
}

export async function signAdminToken(secret: string, ttlSeconds = 43200): Promise<string> {
  const header = toBase64Url(new TextEncoder().encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = toBase64Url(
    new TextEncoder().encode(
      JSON.stringify({
        role: 'founder_admin',
        iat: nowSec,
        exp: nowSec + ttlSeconds,
      })
    )
  );
  const signingInput = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signingInput));
  return `${signingInput}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyAdminToken(secret: string, authHeader: string | null): Promise<boolean> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [header, payload, signature] = parts;
  const signingInput = `${header}.${payload}`;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const expectedSig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signingInput));
  const expectedSigB64 = toBase64Url(new Uint8Array(expectedSig));
  if (!timingSafeEqual(signature, expectedSigB64)) return false;

  try {
    const decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(payload))) as {
      role?: string;
      exp?: number;
    };
    const nowSec = Math.floor(Date.now() / 1000);
    return decoded.role === 'founder_admin' && typeof decoded.exp === 'number' && decoded.exp > nowSec;
  } catch {
    return false;
  }
}
