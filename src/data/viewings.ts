import { AgencyPlan, FaqItem, ReportCategory, ViewingCard } from '../types/viewproof';

export const PHOTO_ASSETS = {
  gwarinpaDuplex: '/src/assets/images/hero_abuja_duplex_1796755655601.jpg',
  maitamaApartment: '/src/assets/images/property_maitama_apartment_1796755655622.jpg',
  jabiWaterfront: '/src/assets/images/property_jabi_waterfront_1796755657704.jpg',
  wuseShortlet: '/src/assets/images/property_wuse_shortlet_1796755657770.jpg',
  hostInspection: '/src/assets/images/host_field_inspection_1796755657340.jpg',
  viewingHandover: '/src/assets/images/viewing_key_handover_1796755657971.jpg',
} as const;

export const INITIAL_VIEWING_CARDS: ViewingCard[] = [
  {
    id: 'vp-gwarinpa-01',
    title: '3 bedroom duplex with parking for two cars',
    area: 'Gwarinpa',
    landmark: 'Close to Gwarinpa 3rd Avenue, behind the estate shopping plaza',
    priceNaira: 4200000,
    priceFormatted: '₦4,200,000',
    pricePeriod: '/yr',
    confirmedText: 'Confirmed yesterday',
    confirmedHoursAgo: 19,
    expiresInDays: 6,
    whatsappConfirmed: true,
    hostName: 'Emeka Obi',
    hostRole: 'Field host',
    hostPhoneMasked: '+234 803 ··· 4812',
    agencyName: 'Ashfield Realty',
    imageUrl: PHOTO_ASSETS.gwarinpaDuplex,
    imageAlt: 'Contemporary 3-bedroom duplex in Gwarinpa, Abuja with paved two-car driveway and balcony',
    highlights: [
      'Gated compound with dedicated two-car interlock driveway',
      '24-hour estate security gate and borehole water supply',
      'Prepaid meter installed; zero inspection or caution fee to view',
    ],
    slots: [
      {
        id: 'slot-gw-1',
        label: 'Tue, 8 Dec · 17:00',
        dayLabel: 'Tue, 8 Dec',
        timeLabel: '17:00',
        spotsLeft: 2,
        sortTimestamp: 1,
      },
      {
        id: 'slot-gw-2',
        label: 'Wed, 9 Dec · 14:00',
        dayLabel: 'Wed, 9 Dec',
        timeLabel: '14:00',
        spotsLeft: 3,
        sortTimestamp: 2,
      },
      {
        id: 'slot-gw-3',
        label: 'Fri, 11 Dec · 10:00',
        dayLabel: 'Fri, 11 Dec',
        timeLabel: '10:00',
        spotsLeft: 1,
        sortTimestamp: 4,
      },
    ],
    auditTrail: [
      {
        id: 'aud-1',
        timestamp: 'Yesterday, 15:40 WAT',
        actor: 'Ashfield Realty',
        summary: 'Reconfirmed unit availability, ₦4,200,000/yr rent, and Emeka Obi as field host.',
      },
      {
        id: 'aud-2',
        timestamp: '2 days ago, 11:15 WAT',
        actor: 'ViewProof System',
        summary: 'Slot Tue 8 Dec · 17:00 reduced to 2 remaining spots after WhatsApp confirmation.',
      },
      {
        id: 'aud-3',
        timestamp: '5 days ago, 09:05 WAT',
        actor: 'Ashfield Realty',
        summary: 'Published initial 7-day viewing card with 3 open inspection windows.',
      },
    ],
  },
  {
    id: 'vp-maitama-02',
    title: '2 bedroom serviced apartment, secure estate',
    area: 'Maitama',
    landmark: 'Opposite Maitama District Hospital, 5 min from Expo Drive',
    priceNaira: 9500000,
    priceFormatted: '₦9,500,000',
    pricePeriod: '/yr',
    confirmedText: 'Confirmed 2 days ago',
    confirmedHoursAgo: 44,
    expiresInDays: 5,
    whatsappConfirmed: true,
    hostName: 'Aisha Bello',
    hostRole: 'Field host',
    hostPhoneMasked: '+234 809 ··· 7104',
    agencyName: 'Northline Homes',
    imageUrl: PHOTO_ASSETS.maitamaApartment,
    imageAlt: 'Sunlit 2-bedroom serviced apartment living room in Maitama, Abuja with oak paneling',
    highlights: [
      '24/7 estate power backup and treated water plant included',
      'Floor-to-ceiling windows with acoustic glazing',
      'Named host meets buyers directly at main security reception',
    ],
    slots: [
      {
        id: 'slot-mt-1',
        label: 'Thu, 10 Dec · 16:00',
        dayLabel: 'Thu, 10 Dec',
        timeLabel: '16:00',
        spotsLeft: 2,
        sortTimestamp: 3,
      },
      {
        id: 'slot-mt-2',
        label: 'Sat, 12 Dec · 11:00',
        dayLabel: 'Sat, 12 Dec',
        timeLabel: '11:00',
        spotsLeft: 3,
        sortTimestamp: 5,
      },
    ],
    auditTrail: [
      {
        id: 'aud-mt-1',
        timestamp: '2 days ago, 14:20 WAT',
        actor: 'Northline Homes',
        summary: 'Confirmed service charge schedule and assigned Aisha Bello for Thursday slots.',
      },
      {
        id: 'aud-mt-2',
        timestamp: '4 days ago, 10:00 WAT',
        actor: 'Northline Homes',
        summary: 'Published 7-day viewing card for Apartment 4B.',
      },
    ],
  },
  {
    id: 'vp-jabi-03',
    title: '2 bedroom apartment with lake view balcony',
    area: 'Jabi',
    landmark: 'Jabi Lake waterfront, 8 min from Jabi Lake Mall',
    priceNaira: 6800000,
    priceFormatted: '₦6,800,000',
    pricePeriod: '/yr',
    confirmedText: 'Confirmed 4 days ago',
    confirmedHoursAgo: 96,
    expiresInDays: 3,
    whatsappConfirmed: true,
    hostName: 'Tunde Fadipe',
    hostRole: 'Field host',
    hostPhoneMasked: '+234 812 ··· 3390',
    agencyName: 'Sahel Property Partners',
    imageUrl: PHOTO_ASSETS.jabiWaterfront,
    imageAlt: 'Modern apartment balcony overlooking Jabi Lake in Abuja at golden hour',
    highlights: [
      'Unobstructed lakeside terrace with glass balustrade',
      'Elevator access, resident gym, and gated waterfront courtyard',
      'Exact asking rent confirmed with agency principal 4 days ago',
    ],
    slots: [
      {
        id: 'slot-jb-1',
        label: 'Wed, 9 Dec · 12:00',
        dayLabel: 'Wed, 9 Dec',
        timeLabel: '12:00',
        spotsLeft: 1,
        sortTimestamp: 2,
      },
      {
        id: 'slot-jb-2',
        label: 'Fri, 11 Dec · 16:30',
        dayLabel: 'Fri, 11 Dec',
        timeLabel: '16:30',
        spotsLeft: 2,
        sortTimestamp: 4,
      },
    ],
    auditTrail: [
      {
        id: 'aud-jb-1',
        timestamp: '4 days ago, 16:50 WAT',
        actor: 'Sahel Property Partners',
        summary: 'Confirmed availability and assigned Tunde Fadipe to host waterfront viewings.',
      },
    ],
  },
  {
    id: 'vp-wuse-04',
    title: '1 bedroom shortlet apartment, fully furnished',
    area: 'Wuse II',
    landmark: 'Off Aminu Kano Crescent, walk to Wuse Market',
    priceNaira: 85000,
    priceFormatted: '₦85,000',
    pricePeriod: '/night',
    confirmedText: 'Confirmed 6 days ago',
    confirmedHoursAgo: 144,
    expiresInDays: 1,
    isExpiringSoon: true,
    whatsappConfirmed: false,
    hostName: 'Aisha Bello',
    hostRole: 'Field host',
    hostPhoneMasked: '+234 809 ··· 7104',
    agencyName: 'Northline Homes',
    imageUrl: PHOTO_ASSETS.wuseShortlet,
    imageAlt: 'Furnished 1-bedroom shortlet suite in Wuse II, Abuja with warm walnut paneling and daylight',
    highlights: [
      'Turnkey furnished suite with high-speed fibre and inverter backup',
      'Quiet cul-de-sac off Aminu Kano Crescent',
      'Renewing within 24 hours keeps card active beyond tomorrow',
    ],
    slots: [
      {
        id: 'slot-ws-1',
        label: 'Thu, 10 Dec · 13:00',
        dayLabel: 'Thu, 10 Dec',
        timeLabel: '13:00',
        spotsLeft: 1,
        sortTimestamp: 3,
      },
    ],
    auditTrail: [
      {
        id: 'aud-ws-1',
        timestamp: 'Today, 09:00 WAT',
        actor: 'ViewProof System',
        summary: 'Card entered 24-hour Expiring window; agency reminded on WhatsApp to renew.',
      },
      {
        id: 'aud-ws-2',
        timestamp: '6 days ago, 10:30 WAT',
        actor: 'Northline Homes',
        summary: 'Published shortlet inspection card with Aisha Bello assigned.',
      },
    ],
  },
];

export const REPORT_CATEGORIES: ReportCategory[] = [
  'Place unavailable',
  'Price different',
  'Wrong location',
  'Agent did not come',
  'Place looks different',
  'I felt unsafe',
  'Something else',
];

export const AGENCY_PLANS: AgencyPlan[] = [
  {
    id: 'solo',
    name: 'Solo',
    price: '₦25,000',
    cadence: 'per month',
    summary: 'One agency, up to 2 field hosts',
    features: [
      '5 live viewing cards at a time',
      'Named hosts with WhatsApp confirmations',
      'Timestamped attendance records',
      'Buyer mismatch report workflow',
    ],
    ctaLabel: 'Choose Solo',
  },
  {
    id: 'team',
    name: 'Team',
    price: '₦65,000',
    cadence: 'per month',
    summary: 'Up to 10 hosts across Abuja districts',
    features: [
      'Unlimited live viewing cards and slots',
      'Automatic 7-day freshness expiry & renewal alerts',
      'Team attendance and show-rate dashboards',
      'Priority WhatsApp support & mid-flight edit alerts',
    ],
    ctaLabel: 'Start with Team',
    featured: true,
  },
  {
    id: 'developer',
    name: 'Developer',
    price: 'Volume pricing',
    cadence: 'custom agreement',
    summary: 'Estate developers and relocation firms',
    features: [
      'Multiple estate portfolios under one team',
      'Dedicated human reviewer SLAs',
      'API and webhook integration for CRM sync',
      'Custom host onboarding across FCT',
    ],
    ctaLabel: 'Talk to us',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-b-1',
    group: 'buyers',
    question: 'Do I need an account to book a viewing?',
    answer:
      'No. Buyers book free with just a name, a WhatsApp number, and a chosen slot. Your viewing pass link is the only thing you need afterwards.',
  },
  {
    id: 'faq-b-2',
    group: 'buyers',
    question: 'Why is my slot on hold instead of confirmed?',
    answer:
      'A slot is held for 10 minutes while we deliver your WhatsApp confirmation. If you do not confirm in that window the hold releases, so another buyer can take the time and no slot is wasted.',
  },
  {
    id: 'faq-b-3',
    group: 'buyers',
    question: 'What is the six-digit code for?',
    answer:
      'It proves you are the person who booked. The host sees the same verification state at check-in. ViewProof support will never ask you for it by phone.',
  },
  {
    id: 'faq-b-4',
    group: 'buyers',
    question: 'Can I cancel?',
    answer:
      'Yes, any time before the viewing from your pass or the cancellation link. Cancelling is free and the slot reopens for other buyers. A cancelled booking is never recorded as a no-show.',
  },
  {
    id: 'faq-b-5',
    group: 'buyers',
    question: 'What if the place does not match the card?',
    answer:
      'Report it directly from your viewing pass. A human reviewer compares your report with what the agency confirmed, asks the agency to respond, and shares the outcome with you.',
  },
  {
    id: 'faq-b-6',
    group: 'buyers',
    question: 'Does ViewProof check that the property is real?',
    answer:
      'No. We show what the agency confirmed, including when they last confirmed it. We do not verify title, ownership, building permits, or licensing.',
  },
  {
    id: 'faq-a-1',
    group: 'agencies',
    question: 'Why did my card expire?',
    answer:
      'Cards run for 7 days from your last confirmation. At 24 hours remaining they flip to Expiring. Renewing reactivates the card immediately; unrenewed cards expire and stop accepting bookings.',
  },
  {
    id: 'faq-a-2',
    group: 'agencies',
    question: 'What happens if I change the price or host after a booking?',
    answer:
      'Every affected buyer is notified automatically over WhatsApp and on their viewing pass, and the change is written to the permanent audit trail.',
  },
  {
    id: 'faq-a-3',
    group: 'agencies',
    question: 'Can my host see buyer phone numbers?',
    answer:
      'Hosts see what they need for the viewing — the buyer’s first name, slot, and a masked number. Buyer six-digit codes are never sent to host devices in advance.',
  },
  {
    id: 'faq-a-4',
    group: 'agencies',
    question: 'What can a host do if there is no signal at the property?',
    answer:
      'Check-in queues locally with a signed, timestamped entry and syncs automatically when the device reconnects. Mismatches are flagged for review instead of silently accepted.',
  },
];
