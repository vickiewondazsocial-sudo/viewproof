export type AbujaArea = 'Maitama' | 'Gwarinpa' | 'Wuse II' | 'Jabi' | 'Asokoro' | 'Katampe';

export interface ViewingSlot {
  id: string;
  label: string;
  dayLabel: string;
  timeLabel: string;
  spotsLeft: number;
  sortTimestamp: number;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  summary: string;
}

export interface ViewingCard {
  id: string;
  title: string;
  area: AbujaArea;
  landmark: string;
  priceNaira: number;
  priceFormatted: string;
  pricePeriod: '/yr' | '/night';
  confirmedText: string;
  confirmedHoursAgo: number;
  expiresInDays: number;
  isExpiringSoon?: boolean;
  whatsappConfirmed: boolean;
  hostName: string;
  hostRole: string;
  hostPhoneMasked: string;
  agencyName: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  slots: ViewingSlot[];
  auditTrail: AuditEvent[];
}

export type ReportCategory =
  | 'Place unavailable'
  | 'Price different'
  | 'Wrong location'
  | 'Agent did not come'
  | 'Place looks different'
  | 'I felt unsafe'
  | 'Something else';

export interface BookingPass {
  id: string;
  cardId: string;
  cardTitle: string;
  area: AbujaArea;
  landmark: string;
  priceFormatted: string;
  pricePeriod: '/yr' | '/night';
  agencyName: string;
  hostName: string;
  hostRole: string;
  hostPhoneMasked: string;
  slotId: string;
  slotLabel: string;
  buyerName: string;
  buyerPhone: string;
  code: string;
  status: 'held' | 'confirmed' | 'checked_in' | 'cancelled' | 'reported';
  createdAt: string;
  checkedInAt?: string;
  report?: {
    reportId: string;
    category: ReportCategory;
    notes: string;
    submittedAt: string;
  };
}

export interface AgencyPlan {
  id: 'solo' | 'team' | 'developer';
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  group: 'buyers' | 'agencies';
  question: string;
  answer: string;
}
