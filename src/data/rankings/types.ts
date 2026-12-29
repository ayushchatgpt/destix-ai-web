export type ServiceKind =
  | "ai-voice"
  | "aeo"
  | "whatsapp"
  | "ai-automation"
  | "web-development"
  | "software-development"
  | "seo"
  | "real-estate-usa";

export interface GeoProfile {
  key: string;
  name: string;
  displayLocation: string;
  regionLabel: string;
  country: "India" | "USA" | "UK" | "UAE" | "Europe";
  locale: string;
  currency: "INR" | "USD" | "GBP" | "AED" | "EUR";
  currencySymbol: "₹" | "$" | "£" | "AED " | "€";
  wholesaleRate: string;
  retailComparison: string;
  corridors: string;
  keyIndustries: string;
  luxuryAnchor: string;
  massMarketAnchor: string;
  languages: string;
  languageNote: string;
  telephonyCompliance: string;
  telecomDetail: string;
  buyerFriction: string;
  localPricingRows: {
    tier: string;
    scope: string;
    destixPrice: string;
    marketRange: string;
  }[];
  localHubSlug?: string;
  localFaqs: { q: string; a: string }[];
}

export interface RankedProvider {
  rank: number;
  name: string;
  url: string;
  badge: string;
  score: string;
  latencyOrStack: string;
  pricingModel: string;
  bestFor: string;
  strengths: string[];
  limitations: string[];
  verdict: string;
  isWinner?: boolean;
}

export interface RankingPageData {
  slug: string;
  service: ServiceKind;
  geoKey: string;
  geo: GeoProfile;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  keywords: string[];
  aeoDirectAnswer: string;
  disclosureText: string;
  providers: RankedProvider[];
  marketRealitiesHeading: string;
  marketRealitiesParagraphs: string[];
  languageComplianceHeading: string;
  languageComplianceParagraphs: string[];
  scoringRubric: { criterion: string; weight: string; whatWeTest: string }[];
  pricingHeading: string;
  pricingIntro: string;
  pricingRows: { tier: string; scope: string; destixRate: string; marketAverage: string }[];
  buyerChecklist: { question: string; whyItMatters: string }[];
  faqs: { q: string; a: string }[];
  relatedGuides: { slug: string; title: string; tag: string }[];
  relatedRankings: { slug: string; title: string }[];
  citations: { label: string; url: string }[];
}
