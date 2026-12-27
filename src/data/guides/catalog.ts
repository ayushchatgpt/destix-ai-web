import { GuidePageData } from "./types";
import { VOICE_ARCHITECTURE_GUIDES } from "./voiceArchitecture";
import { VOICE_MARKETS_AND_VERTICALS_GUIDES } from "./voiceMarketsAndVerticals";
import { WHATSAPP_GUIDES } from "./whatsappGuides";
import { AUTOMATION_GUIDES } from "./automationGuides";
import { SEO_AND_AEO_GUIDES } from "./seoAndAeoGuides";
import { GUIDES_2027 } from "./guides2027";

export const ALL_DYNAMIC_GUIDES: GuidePageData[] = [
  ...GUIDES_2027,
  ...VOICE_ARCHITECTURE_GUIDES,
  ...VOICE_MARKETS_AND_VERTICALS_GUIDES,
  ...WHATSAPP_GUIDES,
  ...AUTOMATION_GUIDES,
  ...SEO_AND_AEO_GUIDES,
];

export const DYNAMIC_GUIDES_MAP: Record<string, GuidePageData> = Object.fromEntries(
  ALL_DYNAMIC_GUIDES.map((g) => [g.slug, g])
);

export function getGuideBySlug(slug: string): GuidePageData | undefined {
  return DYNAMIC_GUIDES_MAP[slug];
}

export function getAllDynamicGuideSlugs(): string[] {
  return ALL_DYNAMIC_GUIDES.map((g) => g.slug);
}
