export type PageRoute =
  | 'home'
  | 'tatashi'
  | 'pricing'
  | 'early-access'
  | 'success'
  | 'admin'
  | 'about'
  | 'builds'
  | 'lab'
  | 'notes'
  | 'writing'
  | 'journey'
  | 'now'
  | 'resources'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'trust'
  | 'not-found'
  | 'build-detail'
  | 'note-detail'
  | 'lab-detail';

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
  emailSent?: boolean;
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
  emailSent?: boolean;
  error?: string;
  code?: string;
}

export interface AdminMetricsResponse {
  success: boolean;
  generatedAt: string;
  summary: {
    uniqueVisitors: number;
    registrations: number;
    checkoutStarts: number;
    verifiedPayments: number;
    failedPayments: number;
    revenueNgn: number;
    acquisitionSpendNgn: number | null;
    acquisitionSpendUpdatedAt: string | null;
    cacPerLeadNgn: number | null;
    cacPerPaidCustomerNgn: number | null;
  };
  conversionRates: {
    visitorToRegistrationPct: number | null;
    registrationToCheckoutPct: number | null;
    checkoutToPaidPct: number | null;
    registrationToPaidPct: number | null;
    visitorToPaidPct: number | null;
  };
  planDistribution: Record<PlanSlug, { count: number; label: string; monthlyPriceNgn: number }>;
  commitmentDistribution: {
    free_waitlist: number;
    paid_reservation: number;
  };
  referralPerformance: {
    clicks: number;
    registeredReferrals: number;
    convertedReferrals: number;
    conversionPct: number | null;
    topReferrers: {
      referralCode: string;
      name: string;
      totalReferred: number;
      convertedCount: number;
    }[];
  };
  eventCounts: Record<string, number>;
  recentLeads: {
    id: string;
    name: string;
    email: string;
    business_name: string | null;
    referral_code: string;
    referred_by_code: string | null;
    plan_slug: PlanSlug | null;
    commitment_type: CommitmentType | null;
    reservation_status: string | null;
    created_at: string;
  }[];
  recentReservations: {
    id: string;
    paystack_reference: string | null;
    plan_slug: PlanSlug;
    amount_kobo: number;
    currency: string;
    status: string;
    verified_at: string | null;
    created_at: string;
    lead_name: string;
    lead_email: string;
  }[];
}

/**
 * TRUTH & EVIDENCE MODEL
 * Distinctly classifies the epistemic status of all artifacts across the archive:
 * IDEA | PLANNED | IN_PROGRESS | PROTOTYPE | PRIVATE_TEST | SHIPPED | MEASURED | VERIFIED
 * Guarantees that conceptual models, hypotheses, or planned work are never presented as completed outcomes.
 */
export type EvidenceLevel =
  | 'IDEA'              // Conceptual exploration or philosophical thesis
  | 'PLANNED'           // Scoped protocol or planned inquiry; not yet executed
  | 'IN_PROGRESS'       // Active architecture spike or ongoing inquiry
  | 'PROTOTYPE'         // Working code prototype in testbench or client
  | 'PRIVATE_TEST'      // Scoped local testbench or internal evaluation
  | 'SHIPPED'           // Publicly released and functional
  | 'MEASURED'          // Formally quantified with reproducible metrics
  | 'VERIFIED'          // Independently corroborated or audited
  | 'REFUTED'           // Formally tested and disproven
  // Aliases for backwards compatibility:
  | 'HYPOTHESIS'
  | 'PROTOTYPE_SPIKE'
  | 'OBSERVATION'
  | 'VALIDATED';

export interface EvidenceBasis {
  level: EvidenceLevel;
  methodology?: string;       // How the assertion is or will be tested
  evidenceNotes?: string;     // Explicit disclosure of current evidence limits
}

export type BuildStatus = 
  | 'Early Development' 
  | 'In Progress' 
  | 'Prototype' 
  | 'Shipped' 
  | 'Paused';

export type BuildCategory = 
  | 'Marketplace & Commerce' 
  | 'AI & Systems' 
  | 'Developer Tools' 
  | 'Media & Publication'
  | 'Infrastructure';

export interface ProjectTimelineItem {
  date: string;
  title: string;
  notes: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'demo' | 'preview' | 'docs' | 'notes';
}

export type ArchiveEntityType = 
  | 'project' 
  | 'note' 
  | 'lab' 
  | 'milestone' 
  | 'resource' 
  | 'idea'
  | 'PROJECT'
  | 'ARTICLE'
  | 'NOTE'
  | 'EXPERIMENT'
  | 'LAB'
  | 'MILESTONE'
  | 'RESOURCE'
  | 'IDEA';

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  status: BuildStatus;
  evidenceLevel: EvidenceLevel;
  category: BuildCategory;
  dateStarted: string;
  problem: string;
  motivation: string;
  vision: string;
  currentStage: string;
  progressPercentage: number;
  featured: boolean;
  technologies: string[];
  lessonsLearned: string[];
  timeline: ProjectTimelineItem[];
  relatedFieldNotes: string[];
  relatedExperiments?: string[];
  relatedMilestones?: string[];
  relatedIdeas?: string[];
  relatedResources?: string[];
  architectureNotes: string;
  links: ProjectLink[];
}

export type LabStatus = 
  | 'IDEA'
  | 'PLANNED'
  | 'EXPLORING' 
  | 'IN PROGRESS' 
  | 'PROTOTYPE_SPIKE'
  | 'VALIDATED' 
  | 'REFUTED'
  | 'COMPLETED' 
  | 'ABANDONED';

export interface LabExperiment {
  id: string;
  slug: string;
  title: string;
  hypothesis: string;
  evidenceLevel: EvidenceLevel;
  objective: string;
  process: string;
  result: string;
  lesson: string;
  status: LabStatus;
  date: string;
  relatedProject?: string;
  relatedNotes?: string[];
  relatedMilestones?: string[];
  relatedIdeas?: string[];
  relatedResources?: string[];
  tags: string[];
}

export type NoteCategory = 
  | 'BUILDING' 
  | 'IDEAS' 
  | 'LEARNING' 
  | 'BUSINESS' 
  | 'TECHNOLOGY' 
  | 'CREATIVITY' 
  | 'LIFE';

export interface TableOfContentsItem {
  id: string;
  label: string;
  level: number;
}

export interface FieldNote {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  publicationDate: string;
  updatedDate: string;
  category: NoteCategory;
  tags: string[];
  readingTime: string;
  featured: boolean;
  summary: string;
  content: string[]; // paragraph blocks / markdown-style sections
  tableOfContents: TableOfContentsItem[];
  relatedProjects: string[];
  relatedArticles: string[];
  relatedExperiments?: string[];
  relatedMilestones?: string[];
  relatedIdeas?: string[];
  relatedResources?: string[];
}

export type MilestoneType = 
  | 'idea' 
  | 'project_started' 
  | 'product_launched' 
  | 'experiment' 
  | 'lesson' 
  | 'failure' 
  | 'breakthrough' 
  | 'decision';

export interface JourneyMilestone {
  id: string;
  date: string; // ISO or YYYY-MM
  formattedMonth: string; // e.g. "September 2026"
  title: string;
  type: MilestoneType;
  evidenceLevel?: EvidenceLevel;
  description: string;
  context?: string;
  relatedProjects?: string[];
  relatedNotes?: string[];
  relatedExperiments?: string[];
  relatedIdeas?: string[];
  relatedResources?: string[];
  relatedRoute?: {
    page: PageRoute;
    id?: string;
    label: string;
  };
}

export interface CurrentlyState {
  building: string;
  buildingDetail: string;
  buildingProjectId?: string;
  learning: string;
  learningDetail: string;
  exploring: string;
  exploringDetail: string;
  writingAbout: string;
  writingAboutDetail: string;
}

export type ResourceCategory = 
  | 'AI' 
  | 'DEVELOPMENT' 
  | 'DESIGN' 
  | 'BUSINESS' 
  | 'BOOKS' 
  | 'LEARNING' 
  | 'TOOLS' 
  | 'CREATORS';

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  category: ResourceCategory;
  tags: string[];
  recommendationLevel: 'Essential / Foundation' | 'High Impact' | 'Field Reference';
  notes: string;
  relatedProjects?: string[];
  relatedNotes?: string[];
  relatedExperiments?: string[];
  relatedIdeas?: string[];
}

export interface NowData {
  lastUpdated: string;
  building: { title: string; desc: string; linkRoute?: PageRoute; linkId?: string }[];
  learning: { title: string; desc: string }[];
  exploring: { title: string; desc: string }[];
  reading: { title: string; author: string; status: string; note: string; resourceId?: string }[];
  thinkingAbout: string[];
  next: string[];
}

export interface BeliefItem {
  id: string;
  principle: string;
  explanation: string;
  relatedProjects?: string[];
  relatedNotes?: string[];
  relatedExperiments?: string[];
  relatedResources?: string[];
}

export interface ConnectedArchiveContext {
  projects: Project[];
  notes: FieldNote[];
  experiments: LabExperiment[];
  milestones: JourneyMilestone[];
  resources: ResourceItem[];
  ideas: BeliefItem[];
  totalCount: number;
}

export interface SearchResult {
  id: string;
  title: string;
  snippet: string;
  type: 'Build' | 'Field Note' | 'Lab' | 'Journey' | 'Resource' | 'Idea';
  targetPage: PageRoute;
  targetId?: string;
  meta: string;
}
