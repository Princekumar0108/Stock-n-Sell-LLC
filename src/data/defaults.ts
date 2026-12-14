import type {
  CmsConfig,
  ConsultingPackage,
  ManufacturingLine,
  ServiceItem,
  SystemSettings,
  TranslationRate,
} from '../types/platform.ts';

export const DEFAULT_CALENDLY_URL = 'https://calendly.com/stockandsell-consultation/30min';

export const DEFAULT_CMS_CONFIG: CmsConfig = {
  mode: 'live',
  published: true,
  logoText: "Stock'n Sell",
  companyName: 'BUSINESS CONSULTING SERVICES',
  tagline: 'Discover. Plan. Source. Launch. Grow.',
  navLinks: ['Home', 'Services', 'Packages', 'About Us', 'Resources', 'Contact'],
  headerCtaLabel: 'Book a Consultation',
  heroEyebrow: 'YOUR GLOBAL BUSINESS PARTNER',
  heroTitleLine1: 'From Business Ideas to',
  heroTitleLine2: 'Global Business Execution.',
  heroDescription:
    'We help entrepreneurs and businesses identify profitable opportunities, source quality products from China, provide Chinese translation, and successfully navigate international trade.',
  heroPrimaryCta: 'Book a Consultation',
  heroSecondaryCta: 'Explore Our Packages',
  heroTertiaryCta: 'Request Product Sourcing',
  heroVisualUrl: '/assets/extracted/hero-visual.jpg',
  founderImageUrl: '/assets/extracted/hero-visual.jpg',
  heroBgUrl: '/assets/extracted/hero-visual.jpg',
  heavyMachineryNote: 'Excavators, Dump Trucks, Industrial Processing & Container Freight',
  packagesHeading: 'Choose Your Consulting Package',
  packagesSubtitle: 'Structured solutions for every stage of your business journey.',
  footerEmail: 'consult@stocknsell.com',
  footerPhone: '+1 (800) 555-0194',
  footerAddress: 'Stock\'n Sell LLC — Global Trade & China Sourcing Desk',
  footerWhatsapp: '+1 800 555 0194',
  socialFacebook: 'https://facebook.com/stocknsell',
  socialLinkedin: 'https://linkedin.com/company/stocknsell',
  socialInstagram: 'https://instagram.com/stocknsell',
  socialYoutube: 'https://youtube.com/@stocknsell',
  privacyPolicyUrl: '/privacy',
  termsUrl: '/terms',
  calendlyUrl: DEFAULT_CALENDLY_URL,
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'business-consulting',
    title: 'Business Consulting',
    description:
      'One-on-one strategic advisory to validate profitable business models, structure unit economics, and create an actionable execution roadmap.',
    iconKey: 'handshake',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'china-product-sourcing',
    title: 'China Product Sourcing',
    description:
      'Direct factory sourcing across Guangzhou, Yiwu, Shenzhen, and industrial hubs for machinery, raw materials, and commercial equipment.',
    iconKey: 'cart',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'supplier-verification',
    title: 'Supplier Verification',
    description:
      'On-site factory audits, business license checks, production capacity validation, and pre-shipment quality inspections.',
    iconKey: 'shield',
    active: true,
    displayOrder: 3,
  },
  {
    id: 'chinese-translation',
    title: 'Chinese Translation',
    description:
      'Bilingual Mandarin–English business negotiation, factory visit interpretation, technical specification translation, and contract review.',
    iconKey: 'translate',
    active: true,
    displayOrder: 4,
  },
  {
    id: 'international-procurement',
    title: 'International Procurement',
    description:
      'End-to-end export documentation, sea/air freight coordination, customs clearance guidance, and port-to-door logistics.',
    iconKey: 'ship',
    active: true,
    displayOrder: 5,
  },
  {
    id: 'business-development',
    title: 'Business Development',
    description:
      'Market expansion planning, industrial plant feasibility, distributor partnerships, and post-launch operational scaling.',
    iconKey: 'chart',
    active: true,
    displayOrder: 6,
  },
];

export const DEFAULT_MANUFACTURING_LINES: ManufacturingLine[] = [
  {
    id: 'cassava-processing-line',
    title: 'CASSAVA PROCESSING LINE',
    subtitle: 'Cassava Flour • Starch • Gari • Industrial Use',
    description:
      'Complete turnkey automated cassava washing, peeling, grating, hydraulic dewatering, flash drying, and packaging plants engineered for commercial flour, high-grade starch, and gari production.',
    imageUrl: '/assets/extracted/cassava-line.jpg',
    iconKey: 'gear',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'brick-production-line',
    title: 'BRICK PRODUCTION LINE',
    subtitle: 'Quality Bricks • Blocks • Pavers • Construction Materials',
    description:
      'High-capacity hydraulic concrete and clay brick making lines with automatic batching, vibration molding, palletizing, and curing chambers for construction supply operations.',
    imageUrl: '/assets/extracted/brick-line.jpg',
    iconKey: 'bricks',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'soybean-oil-manufacturing-line',
    title: 'SOYBEAN OIL MANUFACTURING LINE',
    subtitle: 'Soybean Oil • Refined Oil • By-products (Meal)',
    description:
      'Turnkey solvent extraction and oilseed expeller refineries producing food-grade refined soybean cooking oil alongside high-protein soybean meal by-products.',
    imageUrl: '/assets/extracted/soybean-line.jpg',
    iconKey: 'drop',
    active: true,
    displayOrder: 3,
  },
];

export const DEFAULT_PACKAGES: ConsultingPackage[] = [
  {
    id: 'silver',
    slug: 'silver',
    name: 'SILVER',
    subtitle: 'Business Discovery',
    tier: 'silver',
    price: 500,
    depositAmount: 500,
    features: [
      '2 total consultation hours',
      'Business opportunity identification',
      'Business startup roadmap',
      '7 days of follow-up support',
    ],
    ctaLabel: 'Get Silver Package',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'gold',
    slug: 'gold',
    name: 'GOLD',
    subtitle: 'Development & Sourcing',
    tier: 'gold',
    price: 1500,
    depositAmount: 750,
    leadIn: 'Everything in Silver, PLUS:',
    features: [
      '5 total consultation hours',
      'Sourcing of 3 product categories in China',
      '3 hours of Chinese interpretation',
      '15 days of follow-up support',
    ],
    ctaLabel: 'Get Gold Package',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'platinum',
    slug: 'platinum',
    name: 'PLATINUM',
    subtitle: 'International Launch',
    tier: 'platinum',
    price: 2500,
    depositAmount: 1250,
    leadIn: 'Everything in Gold, PLUS:',
    features: [
      '10 total consultation hours',
      'Sourcing of 5 product categories in China',
      '10 hours of Chinese interpretation',
      '30 days of priority support',
    ],
    ctaLabel: 'Get Platinum Package',
    active: true,
    displayOrder: 3,
  },
];

export const DEFAULT_TRANSLATION_RATES: TranslationRate[] = [
  {
    id: 'online-interpretation',
    serviceType: 'Online Chinese interpretation',
    rateAmount: 40,
    unit: 'hour',
    description: 'Live Mandarin–English video or audio interpretation for supplier calls and meetings.',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'physical-interpretation',
    serviceType: 'Physical interpretation in China',
    rateAmount: 60,
    unit: 'hour',
    description: 'On-site bilingual interpreter accompanying you at Chinese factories and trade markets.',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'negotiation-interpretation',
    serviceType: 'Business negotiation interpretation',
    rateAmount: 75,
    unit: 'hour',
    description: 'Senior trade specialist for pricing, MOQ, payment terms, and contract negotiations.',
    active: true,
    displayOrder: 3,
  },
  {
    id: 'written-translation',
    serviceType: 'Written translation',
    rateAmount: 40,
    unit: 'hour',
    description: 'Accurate Chinese-to-English & English-to-Chinese specs, invoices, and contracts.',
    active: true,
    displayOrder: 4,
  },
  {
    id: 'emergency-interpretation',
    serviceType: 'Emergency interpretation',
    rateAmount: 90,
    unit: 'hour',
    description: 'Rapid-response urgent Mandarin interpretation within 2 hours of request.',
    active: true,
    displayOrder: 5,
  },
  {
    id: 'full-day-interpretation',
    serviceType: 'Full-day interpretation',
    rateAmount: 400,
    unit: 'day',
    description: 'Dedicated 8-hour full business day interpretation in China or virtual trade fair.',
    active: true,
    displayOrder: 6,
  },
];

export const DEFAULT_SETTINGS: SystemSettings = {
  companyLegalName: "Stock'n Sell LLC",
  companyEmail: 'consult@stocknsell.com',
  companyPhone: '+1 (800) 555-0194',
  companyAddress: "Stock'n Sell LLC — Global Trade & China Sourcing Desk",
  logoUrl: '',
  taxRatePercent: 0,
  processingFeeFlat: 0,
  currency: 'USD',
  language: 'English (US)',
  emailProvider: 'Resend / SendGrid',
  stripeEnabled: true,
  paypalEnabled: true,
  achEnabled: true,
  calendlyUrl: DEFAULT_CALENDLY_URL,
  zoomDefaultLink: 'https://zoom.us/j/stocknsell-consult',
  whatsappBusinessNumber: '+18005550194',
  requireAdmin2FA: false,
  notifyNewLead: true,
  notifyPayment: true,
  notifyAppointment: true,
};

const FULL_ADMIN_PERMISSIONS = [
  'dashboard', 'customers', 'leads', 'packages', 'services', 'appointments',
  'projects', 'sourcing', 'suppliers', 'translation', 'payments', 'invoices',
  'contracts', 'staff', 'cms', 'blog', 'notifications', 'analytics', 'settings',
  'admin-users', 'activity-logs',
];

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  'Super Admin': ['*'],
  Administrator: FULL_ADMIN_PERMISSIONS,
  Admin: FULL_ADMIN_PERMISSIONS,
  Manager: [
    'dashboard', 'customers', 'leads', 'packages', 'services', 'appointments',
    'projects', 'sourcing', 'suppliers', 'translation', 'payments', 'invoices',
    'contracts', 'staff', 'cms', 'blog', 'notifications', 'analytics', 'activity-logs',
  ],
  'Sales Executive': [
    'dashboard', 'customers', 'leads', 'appointments', 'sourcing', 'notifications',
  ],
  Consultant: [
    'dashboard', 'customers', 'appointments', 'projects', 'sourcing', 'suppliers', 'translation',
  ],
  'Finance Manager': [
    'dashboard', 'customers', 'payments', 'invoices', 'contracts', 'analytics',
  ],
  'Content Manager': [
    'dashboard', 'services', 'cms', 'blog', 'notifications',
  ],
};
