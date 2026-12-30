import {
  CommitmentType,
  LeadRegistrationResponse,
  PaymentInitResponse,
  PaymentVerifyResponse,
  PlanSlug,
  ReservationResponse,
} from '../../types';
import { EARLY_ACCESS_RESERVATION_NGN, getPlanBySlug } from '../../data/plans';

interface PreviewLeadRecord {
  leadId: string;
  name: string;
  email: string;
  businessName?: string;
  phone?: string;
  planSlug: PlanSlug;
  commitmentType: CommitmentType;
  referralCode: string;
  referredByCode?: string;
  reservationId?: string;
  reference?: string;
  receiptNumber?: number;
  createdAt: string;
}

const PREVIEW_STORAGE_KEY = 'tatashi_preview_registrations_v1';

function readPreviewLeads(): PreviewLeadRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PREVIEW_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PreviewLeadRecord[]) : [];
  } catch {
    return [];
  }
}

function writePreviewLeads(records: PreviewLeadRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

function makeCodeSegment(len = 4): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(len);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < len; i += 1) {
      out += chars[bytes[i] % chars.length];
    }
    return out;
  }
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

async function tryApiJson<T>(
  url: string,
  init: RequestInit
): Promise<{ ok: boolean; apiUnavailable?: boolean; status?: number; data?: T }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(url, { ...init, signal: controller.signal });
    clearTimeout(timeout);

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, apiUnavailable: true, status: response.status };
    }

    const data = (await response.json()) as T;
    if (response.ok) {
      return { ok: true, data };
    }
    return { ok: false, apiUnavailable: false, status: response.status, data };
  } catch {
    return { ok: false, apiUnavailable: true, status: 0 };
  }
}

export async function registerEarlyAccessLead(payload: {
  name: string;
  email: string;
  businessName?: string;
  phone?: string;
  planSlug: PlanSlug;
  commitmentType: CommitmentType;
  referralCode?: string;
  source?: string;
  sessionId?: string;
  turnstileToken?: string;
  _gotcha?: string;
}): Promise<LeadRegistrationResponse> {
  if (payload._gotcha) {
    return { success: false, error: 'Submission rejected.' };
  }

  const res = await tryApiJson<LeadRegistrationResponse>('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    return res.data;
  }

  if (!res.apiUnavailable && res.data) {
    return res.data;
  }

  // Honest client-side preview fallback when Cloudflare Functions are not mounted
  const normalizedEmail = payload.email.trim().toLowerCase();
  const existingLeads = readPreviewLeads();
  const existing = existingLeads.find((l) => l.email === normalizedEmail);
  const plan = getPlanBySlug(payload.planSlug);

  if (existing) {
    existing.name = payload.name.trim();
    existing.planSlug = payload.planSlug;
    existing.commitmentType = payload.commitmentType;
    existing.businessName = payload.businessName?.trim() || existing.businessName;
    existing.phone = payload.phone?.trim() || existing.phone;
    if (!existing.receiptNumber) {
      existing.receiptNumber = existingLeads.length;
    }
    writePreviewLeads(existingLeads);

    return {
      success: true,
      leadId: existing.leadId,
      planSelectionId: `prev_sel_${existing.leadId}`,
      planSlug: existing.planSlug,
      monthlyPriceNgn: plan.monthlyPriceNgn,
      referralCode: existing.referralCode,
      receiptNumber: existing.receiptNumber,
      isExistingLead: true,
      hasPaidReservation: false,
      emailSent: false,
      previewMode: true,
    };
  }

  const nextReceiptNumber = existingLeads.length + 1;
  const newLead: PreviewLeadRecord = {
    leadId: `prev_lead_${Date.now()}_${makeCodeSegment(4)}`,
    name: payload.name.trim(),
    email: normalizedEmail,
    businessName: payload.businessName?.trim() || undefined,
    phone: payload.phone?.trim() || undefined,
    planSlug: payload.planSlug,
    commitmentType: payload.commitmentType,
    referralCode: `TAT-${makeCodeSegment(4)}-${makeCodeSegment(4)}`,
    referredByCode: payload.referralCode?.trim().toUpperCase() || undefined,
    receiptNumber: nextReceiptNumber,
    createdAt: new Date().toISOString(),
  };

  existingLeads.unshift(newLead);
  writePreviewLeads(existingLeads);

  return {
    success: true,
    leadId: newLead.leadId,
    planSelectionId: `prev_sel_${newLead.leadId}`,
    planSlug: newLead.planSlug,
    monthlyPriceNgn: plan.monthlyPriceNgn,
    referralCode: newLead.referralCode,
    receiptNumber: newLead.receiptNumber,
    isExistingLead: false,
    hasPaidReservation: false,
    emailSent: false,
    previewMode: true,
  };
}

export async function createReservation(payload: {
  leadId: string;
  planSelectionId?: string;
  planSlug: PlanSlug;
  commitmentType: CommitmentType;
  termsAccepted: boolean;
}): Promise<ReservationResponse> {
  if (payload.leadId.startsWith('prev_lead_')) {
    const leads = readPreviewLeads();
    const target = leads.find((l) => l.leadId === payload.leadId);
    const reservationId = `prev_res_${Date.now()}_${makeCodeSegment(4)}`;
    const reference = `TAT-PREV-${makeCodeSegment(6)}`;
    if (target) {
      target.reservationId = reservationId;
      target.reference = reference;
      target.planSlug = payload.planSlug;
      target.commitmentType = payload.commitmentType;
      writePreviewLeads(leads);
    }
    return {
      success: true,
      mode: payload.commitmentType,
      reservationId,
      leadId: payload.leadId,
      planSlug: payload.planSlug,
      referralCode: target?.referralCode,
      receiptNumber: target?.receiptNumber || leads.length || 1,
      amountKobo: payload.commitmentType === 'paid_reservation' ? EARLY_ACCESS_RESERVATION_NGN * 100 : 0,
      amountNgn: payload.commitmentType === 'paid_reservation' ? EARLY_ACCESS_RESERVATION_NGN : 0,
      currency: 'NGN',
      status: payload.commitmentType === 'paid_reservation' ? 'pending_gateway' : 'waitlisted_preview',
      reference,
      previewMode: true,
    };
  }

  const res = await tryApiJson<ReservationResponse>('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (res.ok) return res.data;
  if (!res.apiUnavailable && res.data) return res.data;

  return {
    success: true,
    mode: payload.commitmentType,
    reservationId: `prev_res_${Date.now()}`,
    leadId: payload.leadId,
    planSlug: payload.planSlug,
    status: payload.commitmentType === 'paid_reservation' ? 'pending_gateway' : 'waitlisted_preview',
    reference: `TAT-PREV-${makeCodeSegment(6)}`,
    previewMode: true,
  };
}

export async function initializePaystackPayment(payload: {
  reservationId: string;
  sessionId?: string;
}): Promise<PaymentInitResponse> {
  if (payload.reservationId.startsWith('prev_res_')) {
    return {
      success: false,
      previewMode: true,
      reservationId: payload.reservationId,
      reference: `TAT-PREV-${makeCodeSegment(6)}`,
      error: 'Live Paystack checkout connects once deployed with Cloudflare Functions and Paystack keys. No charge was made.',
      code: 'PREVIEW_MODE',
    };
  }

  const res = await tryApiJson<PaymentInitResponse>('/api/payments/initialize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (res.ok) return res.data;
  if (!res.apiUnavailable && res.data) return res.data;

  return {
    success: false,
    previewMode: true,
    reservationId: payload.reservationId,
    error: 'Live Paystack checkout connects once deployed with Cloudflare Functions and Paystack keys. No charge was made.',
    code: 'PREVIEW_MODE',
  };
}

export async function verifyPaystackPayment(reference: string): Promise<PaymentVerifyResponse> {
  const res = await tryApiJson<PaymentVerifyResponse>(
    `/api/payments/verify?reference=${encodeURIComponent(reference)}`,
    { method: 'GET' }
  );

  if (res.ok) return res.data;
  if (!res.apiUnavailable && res.data) return res.data;

  return {
    success: false,
    verified: false,
    status: 'pending',
    reference,
    previewMode: true,
    error: 'Payment verification requires the live server endpoint. No unverified payment is marked complete.',
  };
}
