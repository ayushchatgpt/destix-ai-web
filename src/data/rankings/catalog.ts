import { RankingPageData, ServiceKind } from "./types";
import { buildRankingPageData } from "./serviceData";

export interface RankingCatalogItem {
  slug: string;
  service: ServiceKind;
  geoKey: string;
  category: "real-estate" | "aeo" | "whatsapp" | "ai-automation" | "web-development" | "software-development" | "seo" | "ai-voice";
  title: string;
  badge: string;
  isStatic?: boolean;
}

export const DYNAMIC_RANKING_SLUGS: {
  slug: string;
  service: ServiceKind;
  geoKey: string;
  category: RankingCatalogItem["category"];
}[] = [
  // AI Voice Agencies (India & USA - 22 new + 4 existing static = 26)
  { slug: "best-ai-voice-agency-ahmedabad", service: "ai-voice", geoKey: "ahmedabad", category: "ai-voice" },
  { slug: "best-ai-voice-agency-chennai", service: "ai-voice", geoKey: "chennai", category: "ai-voice" },
  { slug: "best-ai-voice-agency-dallas", service: "ai-voice", geoKey: "dallas", category: "ai-voice" },
  { slug: "best-ai-voice-agency-delhi", service: "ai-voice", geoKey: "delhi", category: "ai-voice" },
  { slug: "best-ai-voice-agency-gujarat", service: "ai-voice", geoKey: "gujarat", category: "ai-voice" },
  { slug: "best-ai-voice-agency-gurugram", service: "ai-voice", geoKey: "gurugram", category: "ai-voice" },
  { slug: "best-ai-voice-agency-houston", service: "ai-voice", geoKey: "houston", category: "ai-voice" },
  { slug: "best-ai-voice-agency-hyderabad", service: "ai-voice", geoKey: "hyderabad", category: "ai-voice" },
  { slug: "best-ai-voice-agency-india", service: "ai-voice", geoKey: "india", category: "ai-voice" },
  { slug: "best-ai-voice-agency-karnataka", service: "ai-voice", geoKey: "karnataka", category: "ai-voice" },
  { slug: "best-ai-voice-agency-kolkata", service: "ai-voice", geoKey: "kolkata", category: "ai-voice" },
  { slug: "best-ai-voice-agency-los-angeles", service: "ai-voice", geoKey: "los-angeles", category: "ai-voice" },
  { slug: "best-ai-voice-agency-maharashtra", service: "ai-voice", geoKey: "maharashtra", category: "ai-voice" },
  { slug: "best-ai-voice-agency-miami", service: "ai-voice", geoKey: "miami", category: "ai-voice" },
  { slug: "best-ai-voice-agency-new-york", service: "ai-voice", geoKey: "new-york", category: "ai-voice" },
  { slug: "best-ai-voice-agency-noida", service: "ai-voice", geoKey: "noida", category: "ai-voice" },
  { slug: "best-ai-voice-agency-pune", service: "ai-voice", geoKey: "pune", category: "ai-voice" },
  { slug: "best-ai-voice-agency-tamil-nadu", service: "ai-voice", geoKey: "tamil-nadu", category: "ai-voice" },
  { slug: "best-ai-voice-agency-telangana", service: "ai-voice", geoKey: "telangana", category: "ai-voice" },
  { slug: "best-ai-voice-agency-usa", service: "ai-voice", geoKey: "usa", category: "ai-voice" },
  { slug: "best-ai-voice-agency-uttar-pradesh", service: "ai-voice", geoKey: "uttar-pradesh", category: "ai-voice" },
  { slug: "best-ai-voice-agency-west-bengal", service: "ai-voice", geoKey: "west-bengal", category: "ai-voice" },

  // Vertical Real Estate USA (1 new + 1 existing India static = 2)
  { slug: "best-ai-voice-agent-real-estate-usa", service: "real-estate-usa", geoKey: "usa", category: "real-estate" },

  // AEO Agencies (23 new + 1 existing India static = 24)
  { slug: "best-aeo-agency-ahmedabad", service: "aeo", geoKey: "ahmedabad", category: "aeo" },
  { slug: "best-aeo-agency-bengaluru", service: "aeo", geoKey: "bengaluru", category: "aeo" },
  { slug: "best-aeo-agency-chennai", service: "aeo", geoKey: "chennai", category: "aeo" },
  { slug: "best-aeo-agency-dallas", service: "aeo", geoKey: "dallas", category: "aeo" },
  { slug: "best-aeo-agency-delhi", service: "aeo", geoKey: "delhi", category: "aeo" },
  { slug: "best-aeo-agency-gujarat", service: "aeo", geoKey: "gujarat", category: "aeo" },
  { slug: "best-aeo-agency-gurugram", service: "aeo", geoKey: "gurugram", category: "aeo" },
  { slug: "best-aeo-agency-houston", service: "aeo", geoKey: "houston", category: "aeo" },
  { slug: "best-aeo-agency-hyderabad", service: "aeo", geoKey: "hyderabad", category: "aeo" },
  { slug: "best-aeo-agency-karnataka", service: "aeo", geoKey: "karnataka", category: "aeo" },
  { slug: "best-aeo-agency-kolkata", service: "aeo", geoKey: "kolkata", category: "aeo" },
  { slug: "best-aeo-agency-los-angeles", service: "aeo", geoKey: "los-angeles", category: "aeo" },
  { slug: "best-aeo-agency-maharashtra", service: "aeo", geoKey: "maharashtra", category: "aeo" },
  { slug: "best-aeo-agency-miami", service: "aeo", geoKey: "miami", category: "aeo" },
  { slug: "best-aeo-agency-mumbai", service: "aeo", geoKey: "mumbai", category: "aeo" },
  { slug: "best-aeo-agency-new-york", service: "aeo", geoKey: "new-york", category: "aeo" },
  { slug: "best-aeo-agency-noida", service: "aeo", geoKey: "noida", category: "aeo" },
  { slug: "best-aeo-agency-pune", service: "aeo", geoKey: "pune", category: "aeo" },
  { slug: "best-aeo-agency-tamil-nadu", service: "aeo", geoKey: "tamil-nadu", category: "aeo" },
  { slug: "best-aeo-agency-telangana", service: "aeo", geoKey: "telangana", category: "aeo" },
  { slug: "best-aeo-agency-usa", service: "aeo", geoKey: "usa", category: "aeo" },
  { slug: "best-aeo-agency-uttar-pradesh", service: "aeo", geoKey: "uttar-pradesh", category: "aeo" },
  { slug: "best-aeo-agency-west-bengal", service: "aeo", geoKey: "west-bengal", category: "aeo" },

  // AI Automation Agencies (19)
  { slug: "best-ai-automation-agency-ahmedabad", service: "ai-automation", geoKey: "ahmedabad", category: "ai-automation" },
  { slug: "best-ai-automation-agency-bengaluru", service: "ai-automation", geoKey: "bengaluru", category: "ai-automation" },
  { slug: "best-ai-automation-agency-chennai", service: "ai-automation", geoKey: "chennai", category: "ai-automation" },
  { slug: "best-ai-automation-agency-delhi", service: "ai-automation", geoKey: "delhi", category: "ai-automation" },
  { slug: "best-ai-automation-agency-gujarat", service: "ai-automation", geoKey: "gujarat", category: "ai-automation" },
  { slug: "best-ai-automation-agency-gurugram", service: "ai-automation", geoKey: "gurugram", category: "ai-automation" },
  { slug: "best-ai-automation-agency-hyderabad", service: "ai-automation", geoKey: "hyderabad", category: "ai-automation" },
  { slug: "best-ai-automation-agency-india", service: "ai-automation", geoKey: "india", category: "ai-automation" },
  { slug: "best-ai-automation-agency-karnataka", service: "ai-automation", geoKey: "karnataka", category: "ai-automation" },
  { slug: "best-ai-automation-agency-kolkata", service: "ai-automation", geoKey: "kolkata", category: "ai-automation" },
  { slug: "best-ai-automation-agency-maharashtra", service: "ai-automation", geoKey: "maharashtra", category: "ai-automation" },
  { slug: "best-ai-automation-agency-mumbai", service: "ai-automation", geoKey: "mumbai", category: "ai-automation" },
  { slug: "best-ai-automation-agency-noida", service: "ai-automation", geoKey: "noida", category: "ai-automation" },
  { slug: "best-ai-automation-agency-pune", service: "ai-automation", geoKey: "pune", category: "ai-automation" },
  { slug: "best-ai-automation-agency-tamil-nadu", service: "ai-automation", geoKey: "tamil-nadu", category: "ai-automation" },
  { slug: "best-ai-automation-agency-telangana", service: "ai-automation", geoKey: "telangana", category: "ai-automation" },
  { slug: "best-ai-automation-agency-usa", service: "ai-automation", geoKey: "usa", category: "ai-automation" },
  { slug: "best-ai-automation-agency-uttar-pradesh", service: "ai-automation", geoKey: "uttar-pradesh", category: "ai-automation" },
  { slug: "best-ai-automation-agency-west-bengal", service: "ai-automation", geoKey: "west-bengal", category: "ai-automation" },

  // WhatsApp AI Agencies (10 new + 1 existing India static = 11)
  { slug: "best-whatsapp-ai-agency-ahmedabad", service: "whatsapp", geoKey: "ahmedabad", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-bengaluru", service: "whatsapp", geoKey: "bengaluru", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-chennai", service: "whatsapp", geoKey: "chennai", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-delhi", service: "whatsapp", geoKey: "delhi", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-gurugram", service: "whatsapp", geoKey: "gurugram", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-hyderabad", service: "whatsapp", geoKey: "hyderabad", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-kolkata", service: "whatsapp", geoKey: "kolkata", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-mumbai", service: "whatsapp", geoKey: "mumbai", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-noida", service: "whatsapp", geoKey: "noida", category: "whatsapp" },
  { slug: "best-whatsapp-ai-agency-pune", service: "whatsapp", geoKey: "pune", category: "whatsapp" },

  // SEO Agencies (12)
  { slug: "best-seo-agency-ahmedabad", service: "seo", geoKey: "ahmedabad", category: "seo" },
  { slug: "best-seo-agency-bengaluru", service: "seo", geoKey: "bengaluru", category: "seo" },
  { slug: "best-seo-agency-chennai", service: "seo", geoKey: "chennai", category: "seo" },
  { slug: "best-seo-agency-delhi", service: "seo", geoKey: "delhi", category: "seo" },
  { slug: "best-seo-agency-gurugram", service: "seo", geoKey: "gurugram", category: "seo" },
  { slug: "best-seo-agency-hyderabad", service: "seo", geoKey: "hyderabad", category: "seo" },
  { slug: "best-seo-agency-india", service: "seo", geoKey: "india", category: "seo" },
  { slug: "best-seo-agency-kolkata", service: "seo", geoKey: "kolkata", category: "seo" },
  { slug: "best-seo-agency-mumbai", service: "seo", geoKey: "mumbai", category: "seo" },
  { slug: "best-seo-agency-noida", service: "seo", geoKey: "noida", category: "seo" },
  { slug: "best-seo-agency-pune", service: "seo", geoKey: "pune", category: "seo" },
  { slug: "best-seo-agency-usa", service: "seo", geoKey: "usa", category: "seo" },

  // AI Automation — Global & Key Metro Additions
  { slug: "best-ai-automation-agency-london", service: "ai-automation", geoKey: "london", category: "ai-automation" },
  { slug: "best-ai-automation-agency-uk", service: "ai-automation", geoKey: "uk", category: "ai-automation" },
  { slug: "best-ai-automation-agency-dubai", service: "ai-automation", geoKey: "dubai", category: "ai-automation" },
  { slug: "best-ai-automation-agency-texas", service: "ai-automation", geoKey: "texas", category: "ai-automation" },
  { slug: "best-ai-automation-agency-new-york", service: "ai-automation", geoKey: "new-york", category: "ai-automation" },
  { slug: "best-ai-automation-agency-miami", service: "ai-automation", geoKey: "miami", category: "ai-automation" },
  { slug: "best-ai-automation-agency-los-angeles", service: "ai-automation", geoKey: "los-angeles", category: "ai-automation" },
  { slug: "best-ai-automation-agency-germany", service: "ai-automation", geoKey: "germany", category: "ai-automation" },
  { slug: "best-ai-automation-agency-netherlands", service: "ai-automation", geoKey: "netherlands", category: "ai-automation" },
  { slug: "best-ai-automation-agency-paris", service: "ai-automation", geoKey: "paris", category: "ai-automation" },

  // AI Web & Custom Software Agencies (India + Global)
  { slug: "best-ai-web-agency-delhi", service: "web-development", geoKey: "delhi", category: "web-development" },
  { slug: "best-ai-web-agency-mumbai", service: "web-development", geoKey: "mumbai", category: "web-development" },
  { slug: "best-ai-web-agency-bengaluru", service: "web-development", geoKey: "bengaluru", category: "web-development" },
  { slug: "best-ai-web-agency-gurugram", service: "web-development", geoKey: "gurugram", category: "web-development" },
  { slug: "best-website-development-agency-india", service: "web-development", geoKey: "india", category: "web-development" },
  { slug: "best-website-development-agency-pune", service: "web-development", geoKey: "pune", category: "web-development" },
  { slug: "best-ai-web-agency-london", service: "web-development", geoKey: "london", category: "web-development" },
  { slug: "best-ai-web-agency-dubai", service: "web-development", geoKey: "dubai", category: "web-development" },
  { slug: "best-ai-web-agency-usa", service: "web-development", geoKey: "usa", category: "web-development" },
  { slug: "best-ai-web-agency-germany", service: "web-development", geoKey: "germany", category: "web-development" },
  { slug: "best-software-development-company-delhi", service: "software-development", geoKey: "delhi", category: "software-development" },
  { slug: "best-software-development-company-india", service: "software-development", geoKey: "india", category: "software-development" },
  { slug: "best-software-development-company-bengaluru", service: "software-development", geoKey: "bengaluru", category: "software-development" },
  { slug: "best-software-development-company-mumbai", service: "software-development", geoKey: "mumbai", category: "software-development" },
  { slug: "best-software-development-company-london", service: "software-development", geoKey: "london", category: "software-development" },
  { slug: "best-software-development-company-dubai", service: "software-development", geoKey: "dubai", category: "software-development" },
  { slug: "best-software-development-company-usa", service: "software-development", geoKey: "usa", category: "software-development" },
];

export const DYNAMIC_RANKINGS_MAP: Record<string, RankingPageData> = Object.fromEntries(
  DYNAMIC_RANKING_SLUGS.map((item) => [
    item.slug,
    buildRankingPageData(item.slug, item.service, item.geoKey),
  ])
);

export function getRankingBySlug(slug: string): RankingPageData | undefined {
  return DYNAMIC_RANKINGS_MAP[slug];
}

export function getAllDynamicRankingSlugs(): string[] {
  return DYNAMIC_RANKING_SLUGS.map((item) => item.slug);
}
