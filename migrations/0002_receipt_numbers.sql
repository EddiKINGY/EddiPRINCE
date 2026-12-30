-- Additive Migration: Permanent sequential receipt numbers for leads & verified deposits
-- Run via: wrangler d1 migrations apply eddiprince-commercial --remote

ALTER TABLE leads ADD COLUMN receipt_number INTEGER;
ALTER TABLE reservations ADD COLUMN receipt_number INTEGER;

CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_receipt_number
  ON leads(receipt_number)
  WHERE receipt_number IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_reservations_receipt_number
  ON reservations(receipt_number)
  WHERE receipt_number IS NOT NULL;

CREATE TABLE IF NOT EXISTS receipt_counters (
  counter_key TEXT PRIMARY KEY,
  last_value INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO receipt_counters (counter_key, last_value, updated_at)
VALUES ('tatashi_receipt', 0, datetime('now'));
