export type PageRoute =
  | 'product'
  | 'coming-soon';

export type PlanSlug = 'starter' | 'growth' | 'business';
export type CommitmentType = 'free_waitlist' | 'paid_reservation';

export interface PlanConfig {
  slug: PlanSlug;
  name: string;
  monthlyPriceNgn: number;
  summary: string;
  targetMerchant: string;
  included: string[];
  limits: {
    skuLimit: string;
    teamSeats: string;
    inventoryLocations: string;
    aiCopilotQuota: string;
    settlementSupport: string;
  };
}

export interface LeadRegistrationResponse {
  success: boolean;
  leadId?: string;
  planSelectionId?: string;
  planSlug?: PlanSlug;
  monthlyPriceNgn?: number;
  referralCode?: string;
  isExistingLead?: boolean;
  hasPaidReservation?: boolean;
  paidReference?: string | null;
  referralStatus?: string;
  receiptNumber?: number;
  emailSent?: boolean;
  previewMode?: boolean;
  error?: string;
  code?: string;
}

export interface ReservationResponse {
  success: boolean;
  mode?: CommitmentType;
  reservationId?: string;
  leadId?: string;
  planSlug?: PlanSlug;
  referralCode?: string;
  amountKobo?: number;
  amountNgn?: number;
  currency?: string;
  status?: string;
  paystackReference?: string;
  receiptNumber?: number;
  previewMode?: boolean;
  error?: string;
  code?: string;
  reference?: string;
}

export interface PaymentInitResponse {
  success: boolean;
  reservationId?: string;
  reference?: string;
  accessCode?: string;
  authorizationUrl?: string;
  amountKobo?: number;
  currency?: string;
  previewMode?: boolean;
  error?: string;
  code?: string;
}

export interface PaymentVerifyResponse {
  success: boolean;
  verified?: boolean;
  status?: 'pending' | 'paid' | 'failed' | 'refunded';
  gatewayStatus?: string;
  reference?: string;
  planSlug?: PlanSlug;
  planName?: string;
  monthlyPriceNgn?: number;
  amountPaidNgn?: number;
  creditNgn?: number;
  verifiedAt?: string | null;
  referralCode?: string;
  leadName?: string;
  leadEmail?: string;
  receiptNumber?: number;
  emailSent?: boolean;
  previewMode?: boolean;
  error?: string;
  code?: string;
}
