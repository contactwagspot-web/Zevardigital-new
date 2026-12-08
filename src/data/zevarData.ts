export type PuzzleDirection = 'left' | 'right' | 'top' | 'bottom';
export type CollageShape = 'wide' | 'portrait' | 'landscape';

export interface PortfolioProject {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  url: string;
  verifiedScreenshot: string | null;
  collageShape: CollageShape;
  puzzleDirection: PuzzleDirection;
  referenceNote?: string;
}

export interface PricingTier {
  id: string;
  tierName: string;
  priceInr: string;
  summary: string;
}

export interface PricingCategory {
  id: 'custom-websites' | 'shopify-stores' | 'digital-marketing';
  title: string;
  subtitle: string;
  disclaimer: string;
  tiers: readonly PricingTier[];
}

export interface ServiceDetail {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverablesNote: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const ZEVAR_CONTACT = {
  businessName: 'ZEVAR',
  location: 'Calicut, Kerala, India',
  whatsappDisplay: '+91 8281831885',
  whatsappBaseUrl: 'https://wa.me/918281831885',
  defaultWhatsappMessage:
    "Hello ZEVAR, I’m interested in your digital services. I’d like to discuss a project.",
} as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'skinityplus',
    index: '01',
    name: 'SKINITY+',
    category: 'Beauty & Skincare E-Commerce',
    description:
      'Editorial skincare storefront designed for clear product routine discovery and streamlined checkout.',
    url: 'https://skinityplus.beauty',
    verifiedScreenshot: '/portfolio/skinityplus.jpg',
    collageShape: 'wide',
    puzzleDirection: 'left',
  },
  {
    id: 'maaccbro',
    index: '02',
    name: 'MAACCBRO',
    category: 'Fashion & Denim E-Commerce',
    description:
      'Contemporary apparel and denim digital flagship highlighting drop collections and fit categories.',
    url: 'https://maaccbro.co.in',
    verifiedScreenshot: '/portfolio/maaccbro.jpg',
    collageShape: 'portrait',
    puzzleDirection: 'top',
  },
  {
    id: 'emeraldwash',
    index: '03',
    name: 'EMERALD WASH',
    category: 'Laundry & Dry-Cleaning Website',
    description:
      'Clean service website built around doorstep garment care convenience and direct WhatsApp booking.',
    url: 'https://emeraldwash.co.in',
    verifiedScreenshot: '/portfolio/emeraldwash.jpg',
    collageShape: 'landscape',
    puzzleDirection: 'right',
  },
  {
    id: 'emmanueltravels',
    index: '04',
    name: 'EMMANUEL TRAVELS',
    category: 'Travel & Transportation Website',
    description:
      'Fleet showcase and instant quotation website presenting coaches, tempo travellers, and city transfers.',
    url: 'https://emmanueltravels.in',
    verifiedScreenshot: '/portfolio/emmanueltravels.jpg',
    collageShape: 'portrait',
    puzzleDirection: 'bottom',
  },
  {
    id: 'auramedpharmacy',
    index: '05',
    name: 'AURA MED PHARMACY',
    category: 'Pharmacy & Healthcare Website',
    description:
      'Healthcare and pharmacy digital presence structured for accessible medicine information and trust.',
    url: 'https://auramedpharmacy.com',
    verifiedScreenshot: null,
    collageShape: 'landscape',
    puzzleDirection: 'left',
    referenceNote: 'Pharmacy & Healthcare Platform · Live Website',
  },
  {
    id: 'alankritweaves',
    index: '06',
    name: 'ALANKRIT WEAVES',
    category: 'Saree & Fashion E-Commerce',
    description:
      'Handcrafted Indian silk saree e-commerce flagship pairing heritage photography with curated navigation.',
    url: 'https://alankritweaves.com',
    verifiedScreenshot: '/portfolio/alankritweaves.jpg',
    collageShape: 'wide',
    puzzleDirection: 'right',
  },
  {
    id: 'dreamshades',
    index: '07',
    name: 'DREAM SHADES',
    category: 'Beauty & Skincare E-Commerce',
    description:
      'Routine-focused skincare commerce website engineered around daily regimen merchandising.',
    url: 'https://www.shopdreamshades.com',
    verifiedScreenshot: '/portfolio/dreamshades.jpg',
    collageShape: 'portrait',
    puzzleDirection: 'bottom',
  },
  {
    id: 'marqa',
    index: '08',
    name: 'MARQA',
    category: 'Jewellery & Luxury E-Commerce',
    description:
      'Fine diamond jewellery flagship emphasizing quiet luxury framing, engagement collections, and refinement.',
    url: 'https://marqa.in',
    verifiedScreenshot: '/portfolio/marqa.jpg',
    collageShape: 'wide',
    puzzleDirection: 'top',
  },
] as const;

export const SERVICES_LIST: readonly ServiceDetail[] = [
  {
    id: 'custom-website-development',
    index: '01',
    title: 'Custom Website Development',
    summary:
      'Bespoke business websites, executive portfolios, and high-impact landing pages tailored around your brand identity.',
    deliverablesNote: 'Responsive desktop & mobile architecture · Clean structured presentation',
  },
  {
    id: 'shopify-store-development',
    index: '02',
    title: 'Shopify Store Development',
    summary:
      'Modern retail and D2C storefronts engineered on Shopify to showcase collections with clarity and smooth purchasing flow.',
    deliverablesNote: 'Editorial merchandising · Storefront configuration & navigation setup',
  },
  {
    id: 'website-redesign',
    index: '03',
    title: 'Website Redesign',
    summary:
      'Transforming outdated or cluttered websites into refined, contemporary digital experiences built for current business goals.',
    deliverablesNote: 'UX restructuring · Visual modernization · Mobile refinement',
  },
  {
    id: 'digital-marketing',
    index: '04',
    title: 'Digital Marketing',
    summary:
      'Strategic advertising direction and audience-focused campaigns designed to build steady digital reach and enquiry flow.',
    deliverablesNote: 'Campaign planning · Creative alignment · Audience targeting',
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understand the business, its goals and requirements.',
  },
  {
    number: '02',
    title: 'STRATEGY',
    description: 'Plan the structure, design direction and digital approach.',
  },
  {
    number: '03',
    title: 'CREATE',
    description: 'Develop the website or digital solution.',
  },
  {
    number: '04',
    title: 'REFINE',
    description: 'Review, improve and prepare the experience for delivery.',
  },
  {
    number: '05',
    title: 'DELIVER',
    description: 'Present the completed project and agreed deliverables.',
  },
] as const;

export const PRICING_CATEGORIES: readonly PricingCategory[] = [
  {
    id: 'custom-websites',
    title: 'Custom Website Development',
    subtitle: 'Bespoke websites, portfolios, and landing pages engineered for Indian businesses.',
    disclaimer: 'Indian Rupee (INR) service fees. Contact us to confirm exact scope and deliverables.',
    tiers: [
      {
        id: 'cw-starter',
        tierName: 'Starter',
        priceInr: '₹1,499',
        summary: 'Entry website package for a concise digital presence.',
      },
      {
        id: 'cw-professional',
        tierName: 'Professional',
        priceInr: '₹2,799',
        summary: 'Structured multi-section website tailored for growing businesses.',
      },
      {
        id: 'cw-premium',
        tierName: 'Premium',
        priceInr: '₹5,000',
        summary: 'Expanded custom website build aligned with flagship brand requirements.',
      },
    ],
  },
  {
    id: 'shopify-stores',
    title: 'Shopify Store Development',
    subtitle: 'E-commerce storefronts crafted for retail and D2C brands.',
    disclaimer:
      'Shopify monthly subscriptions, paid themes, and third-party app costs are not included.',
    tiers: [
      {
        id: 'sh-starter',
        tierName: 'Starter',
        priceInr: '₹3,999',
        summary: 'Foundational Shopify store setup ready to introduce your catalog.',
      },
      {
        id: 'sh-professional',
        tierName: 'Professional',
        priceInr: '₹5,999',
        summary: 'Custom-configured Shopify storefront built for structured merchandising.',
      },
      {
        id: 'sh-premium',
        tierName: 'Premium',
        priceInr: '₹9,999',
        summary: 'Comprehensive Shopify build designed for elevated brand presentation.',
      },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    subtitle: 'Monthly strategic marketing management for visibility and customer reach.',
    disclaimer: 'Advertising media spend is billed separately from ZEVAR monthly service fees.',
    tiers: [
      {
        id: 'dm-starter',
        tierName: 'Starter',
        priceInr: '₹5,000/month',
        summary: 'Focused monthly marketing foundation for consistent digital presence.',
      },
      {
        id: 'dm-growth',
        tierName: 'Growth',
        priceInr: '₹12,000/month',
        summary: 'Expanded campaign direction supporting multi-channel audience growth.',
      },
      {
        id: 'dm-premium',
        tierName: 'Premium',
        priceInr: '₹20,000/month',
        summary: 'Full-scope monthly marketing management for active scaling.',
      },
    ],
  },
] as const;

export const INTERNATIONAL_REGIONS = ['UAE', 'UK', 'USA', 'Australia'] as const;

export type PricingCountryCode = 'india' | 'uae' | 'uk' | 'usa' | 'australia';

export interface CountryPricingProfile {
  code: PricingCountryCode;
  label: string;
  currencyLabel: string;
  mode: 'fixed-inr' | 'custom-quote';
  description: string;
}

export const COUNTRY_PRICING_PROFILES: readonly CountryPricingProfile[] = [
  {
    code: 'india',
    label: 'India (INR)',
    currencyLabel: 'Indian Rupee (INR)',
    mode: 'fixed-inr',
    description:
      'Standard Indian Rupee (INR) packages for businesses operating in India. Editable rates can be customized for scope planning.',
  },
  {
    code: 'uae',
    label: 'UAE',
    currencyLabel: 'UAE Custom Scope',
    mode: 'custom-quote',
    description:
      'Tailored digital builds and e-commerce engagements for UAE brands, scoped directly by deliverables and launch timeline.',
  },
  {
    code: 'uk',
    label: 'UK',
    currencyLabel: 'UK Custom Scope',
    mode: 'custom-quote',
    description:
      'Bespoke corporate websites, Shopify stores, and growth campaigns for UK partners, quoted cleanly per project brief.',
  },
  {
    code: 'usa',
    label: 'USA',
    currencyLabel: 'USA Custom Scope',
    mode: 'custom-quote',
    description:
      'Dedicated digital product, storefront, and marketing engagements for US teams scoped on scope and deliverables.',
  },
  {
    code: 'australia',
    label: 'Australia',
    currencyLabel: 'Australia Custom Scope',
    mode: 'custom-quote',
    description:
      'Custom web engineering and Shopify commerce delivery for Australian businesses quoted directly via enquiry.',
  },
] as const;
