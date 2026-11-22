-- Cloudflare D1 Schema: Tatashi Market Commercial Validation (EddiPRINCE.com)
-- Run via: wrangler d1 migrations apply eddiprince-commercial --remote

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  business_name TEXT,
  phone TEXT,
  referral_code TEXT NOT NULL UNIQUE,
  referred_by_lead_id TEXT,
  referred_by_code TEXT,
  source TEXT NOT NULL DEFAULT 'early_access',
  turnstile_verified INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (referred_by_lead_id) REFERENCES leads(id)
);

CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_referral_code ON leads(referral_code);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);

CREATE TABLE IF NOT EXISTS plan_selections (
  id TEXT PRIMARY KEY,
  lead_id TEXT NOT NULL,
  plan_slug TEXT NOT NULL CHECK (plan_slug IN ('starter', 'growth', 'business')),
  monthly_price_ngn INTEGER NOT NULL,
  commitment_type TEXT NOT NULL CHECK (commitment_type IN ('free_waitlist', 'paid_reservation')),
  created_at TEXT NOT NULL,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_plan_selections_lead_id ON plan_selections(lead_id);
CREATE INDEX IF NOT EXISTS idx_plan_selections_plan_slug ON plan_selections(plan_slug);

CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  lead_id TEXT NOT NULL,
  plan_selection_id TEXT NOT NULL,
  plan_slug TEXT NOT NULL CHECK (plan_slug IN ('starter', 'growth', 'business')),
  amount_kobo INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'NGN',
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  paystack_reference TEXT UNIQUE,
  paystack_access_code TEXT,
  paystack_authorization_url TEXT,
  verified_at TEXT,
  credit_applied INTEGER NOT NULL DEFAULT 0,
  terms_accepted_at TEXT NOT NULL,
  confirmation_email_sent_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  FOREIGN KEY (plan_selection_id) REFERENCES plan_selections(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_reservations_lead_id ON reservations(lead_id);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_reservations_reference ON reservations(paystack_reference);

CREATE TABLE IF NOT EXISTS payment_events (
  id TEXT PRIMARY KEY,
  reservation_id TEXT,
  paystack_reference TEXT NOT NULL,
  event_type TEXT NOT NULL,
  gateway_status TEXT NOT NULL,
  amount_kobo INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'NGN',
  idempotency_key TEXT NOT NULL UNIQUE,
  raw_payload_hash TEXT NOT NULL,
  verified_signature INTEGER NOT NULL DEFAULT 0,
  processed_at TEXT NOT NULL,
  FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_events_reference ON payment_events(paystack_reference);
CREATE INDEX IF NOT EXISTS idx_payment_events_processed_at ON payment_events(processed_at);

CREATE TABLE IF NOT EXISTS referrals (
  id TEXT PRIMARY KEY,
  referrer_lead_id TEXT NOT NULL,
  referred_lead_id TEXT NOT NULL UNIQUE,
  referral_code TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('registered', 'converted')),
  reservation_id TEXT,
  reward_eligible INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  converted_at TEXT,
  FOREIGN KEY (referrer_lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  FOREIGN KEY (referred_lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_lead_id);
CREATE INDEX IF NOT EXISTS idx_referrals_code ON referrals(referral_code);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);

CREATE TABLE IF NOT EXISTS funnel_events (
  id TEXT PRIMARY KEY,
  event_name TEXT NOT NULL,
  session_id TEXT NOT NULL,
  visitor_hash TEXT,
  path TEXT,
  plan_slug TEXT,
  referral_code TEXT,
  metadata_json TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_funnel_events_name ON funnel_events(event_name);
CREATE INDEX IF NOT EXISTS idx_funnel_events_created_at ON funnel_events(created_at);
CREATE INDEX IF NOT EXISTS idx_funnel_events_visitor_hash ON funnel_events(visitor_hash);

CREATE TABLE IF NOT EXISTS rate_limits (
  rate_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_records (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details_json TEXT,
  ip_hash TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_records_created_at ON audit_records(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_records_entity ON audit_records(entity_type, entity_id);

CREATE TABLE IF NOT EXISTS admin_config (
  config_key TEXT PRIMARY KEY,
  config_value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
