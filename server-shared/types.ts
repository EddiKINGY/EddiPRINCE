export interface D1ResultMeta {
  duration?: number;
  changes?: number;
  last_row_id?: number;
}

export interface D1ExecResult<T = Record<string, unknown>> {
  results: T[];
  success: boolean;
  meta: D1ResultMeta;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run<T = Record<string, unknown>>(): Promise<D1ExecResult<T>>;
  all<T = Record<string, unknown>>(): Promise<D1ExecResult<T>>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = Record<string, unknown>>(statements: D1PreparedStatement[]): Promise<D1ExecResult<T>[]>;
  exec(query: string): Promise<unknown>;
}

export interface Env {
  DB?: D1Database;
  PAYSTACK_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  EMAIL_PROVIDER_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  CONTACT_EMAIL?: string;
  CONTACT_WEBHOOK_URL?: string;
  TURNSTILE_SECRET_KEY?: string;
  ADMIN_PASSCODE?: string;
  ADMIN_JWT_SECRET?: string;
  APP_BASE_URL?: string;
}

export type PlanSlug = 'starter' | 'growth' | 'business';
export type CommitmentType = 'free_waitlist' | 'paid_reservation';
export type ReservationStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type ReferralStatus = 'registered' | 'converted';
