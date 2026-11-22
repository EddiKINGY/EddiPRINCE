import {
  AdminMetricsResponse,
  CommitmentType,
  LeadRegistrationResponse,
  PaymentInitResponse,
  PaymentVerifyResponse,
  PlanSlug,
  ReservationResponse,
} from '../../types';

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
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return (await response.json()) as LeadRegistrationResponse;
}

export async function createReservation(payload: {
  leadId: string;
  planSelectionId?: string;
  planSlug: PlanSlug;
  commitmentType: CommitmentType;
  termsAccepted: boolean;
}): Promise<ReservationResponse> {
  const response = await fetch('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return (await response.json()) as ReservationResponse;
}

export async function initializePaystackPayment(payload: {
  reservationId: string;
  sessionId?: string;
}): Promise<PaymentInitResponse> {
  const response = await fetch('/api/payments/initialize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return (await response.json()) as PaymentInitResponse;
}

export async function verifyPaystackPayment(reference: string): Promise<PaymentVerifyResponse> {
  const response = await fetch(`/api/payments/verify?reference=${encodeURIComponent(reference)}`, {
    method: 'GET',
  });
  return (await response.json()) as PaymentVerifyResponse;
}

export async function fetchAdminAuthStatus(): Promise<{
  configured: boolean;
  source: 'env' | 'db' | 'unconfigured';
  dbAvailable?: boolean;
}> {
  const response = await fetch('/api/admin/auth', { method: 'GET' });
  return (await response.json()) as {
    configured: boolean;
    source: 'env' | 'db' | 'unconfigured';
    dbAvailable?: boolean;
  };
}

export async function authenticateAdmin(
  passcode: string,
  mode: 'login' | 'setup' = 'login'
): Promise<{ success: boolean; token?: string; error?: string; code?: string }> {
  const response = await fetch('/api/admin/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode, mode }),
  });
  return (await response.json()) as {
    success: boolean;
    token?: string;
    error?: string;
    code?: string;
  };
}

export async function fetchAdminMetrics(token: string): Promise<AdminMetricsResponse> {
  const response = await fetch('/api/admin/metrics', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const err = (await response.json().catch(() => ({ error: 'Failed to load metrics.' }))) as {
      error?: string;
    };
    throw new Error(err.error || 'Failed to load metrics.');
  }
  return (await response.json()) as AdminMetricsResponse;
}

export async function updateAcquisitionSpend(
  token: string,
  acquisitionSpendNgn: number | null
): Promise<{ success: boolean; acquisitionSpendNgn: number | null }> {
  const response = await fetch('/api/admin/metrics', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ acquisitionSpendNgn }),
  });
  return (await response.json()) as { success: boolean; acquisitionSpendNgn: number | null };
}
