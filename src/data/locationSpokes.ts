import { CANONICAL_LOCATIONS_REGISTRY, CanonicalLocationMeta } from "./locations";

export interface LocationSpokeProfile {
  key: string;
  shortName: string;
  currencyWebStarting: string;
  currencyPilotPrice: string;
  currencySprintRange: string;
  currencyWebAiRange: string;
  currencyPortalRange: string;
  crmStack: string;
  automationPriorities: { title: string; metric: string; desc: string }[];
  corridorUseCases: string[];
  webAdvantageNote: string;
}

const SHORT_NAMES: Record<string, string> = {
  delhi: "Delhi NCR",
  gurugram: "Gurugram",
  noida: "Noida",
  mumbai: "Mumbai",
  pune: "Pune",
  bengaluru: "Bengaluru",
  hyderabad: "Hyderabad",
  chennai: "Chennai",
  chandigarh: "Chandigarh",
  jaipur: "Jaipur",
  lucknow: "Lucknow",
  gujarat: "Gujarat",
  "northeast-india": "Northeast India",
  "north-india": "North India",
  india: "India",
  london: "London",
  uk: "the UK",
  "new-york": "New York",
  miami: "Miami",
  "los-angeles": "Los Angeles",
  texas: "Texas",
  us: "the US",
  dubai: "Dubai & UAE",
  paris: "Paris",
  france: "France",
  netherlands: "Netherlands",
  germany: "Germany",
  europe: "Europe",
};

const CUSTOM_OVERRIDES: Partial<Record<string, Partial<LocationSpokeProfile>>> = {
  mumbai: {
    crmStack: "Zoho CRM, Salesforce, LeadSquared, Practo, Tally & AWS Mumbai ap-south-1 VPCs",
    corridorUseCases: [
      "Bandra Kurla Complex (BKC) wealth desks & advisory intake automation",
      "Worli, South Mumbai & Thane MahaRERA lead capture into CRM + WhatsApp dossiers",
      "Aesthetic, dental & fertility clinic appointment routing with automated reminders",
    ],
    webAdvantageNote: "Fast Next.js sites hosted close to ap-south-1 edge POPs convert South Mumbai & Bandra paid traffic without Elementor lag.",
  },
  bengaluru: {
    crmStack: "HubSpot, Shopify, Shiprocket, Zoho, Freshdesk, Stripe/Razorpay & PostgreSQL",
    corridorUseCases: [
      "Koramangala & Indiranagar B2B SaaS inbound demo qualification & calendar routing",
      "D2C Shopify COD confirmation, NDR rescue & WhatsApp Cart Recovery pipelines",
      "Whitefield engineering & FinTech internal workflow portals (Next.js + FastAPI)",
    ],
    webAdvantageNote: "Engineering-grade Next.js websites with crisp product clarity and instant CRM demo capture for SaaS and D2C teams.",
  },
  gurugram: {
    crmStack: "LeadSquared, Zoho CRM, Salesforce, HubSpot & Google Ads Lead Webhooks",
    corridorUseCases: [
      "Golf Course Road & DLF Phase 1–5 luxury real estate instant qualification + brochure pass",
      "Cyber City corporate lead enrichment, SDR handoff & SLA escalation in n8n",
      "HRERA compliance workflows & custom executive analytics portals",
    ],
  },
  noida: {
    crmStack: "Zoho CRM, LeadSquared, ERPNext, Tally & Meta Ads Lead Forms",
    corridorUseCases: [
      "Sector 62 IT corridor B2B inquiry routing, RFQ extraction & sales notifications",
      "Noida Expressway & Sector 150 UP-RERA real estate WhatsApp + voice follow-up",
      "Industrial distributor order sheet OCR into Tally/PostgreSQL",
    ],
  },
  pune: {
    crmStack: "HubSpot, Zoho CRM, LeadSquared, Shopify, SAP & Custom REST APIs",
    corridorUseCases: [
      "Hinjawadi IT/SaaS pipeline routing, Zapier migration & custom internal dashboards",
      "Kharadi & Baner real estate WhatsApp brochures + site-visit calendar booking",
      "Pimpri-Chinchwad / Chakan industrial RFQ & GST invoice extraction",
    ],
  },
  hyderabad: {
    crmStack: "HubSpot, Salesforce, Zoho, AWS Hyderabad (ap-south-2) VPC & Hospital HIS",
    corridorUseCases: [
      "HITEC City & Financial District B2B tech lead enrichment + multi-stage n8n ops",
      "Jubilee Hills / Kokapet villa buyer qualification & automated CRM updates",
      "Pharma & clinical scheduling pipelines in ap-south-2 resident VPCs",
    ],
  },
  chennai: {
    crmStack: "Zoho (Native Stack), Freshworks, HubSpot, ERP & Industrial Dealer Portals",
    corridorUseCases: [
      "OMR SaaS & B2B software onboarding, Zoho CRM automation & support triage",
      "Sriperumbudur automotive supplier & logistics WhatsApp notification engines",
      "Multilingual Tamil/Tanglish/English buyer enquiry capture on Next.js web builds",
    ],
  },
  gujarat: {
    crmStack: "Zoho Books/CRM, Tally, LeadSquared, IFSCA-aligned AWS Mumbai VPCs",
    corridorUseCases: [
      "GIFT City IFSC fintech investor KYC & compliance document workflows",
      "Ahmedabad SG Highway commercial real estate & Surat diamond/textile WhatsApp catalogs",
      "Vadodara distributor B2B ordering portals built on Next.js + FastAPI",
    ],
  },
  london: {
    crmStack: "Reapit, Alto, HubSpot, Salesforce & AWS London (eu-west-2) UK GDPR VPCs",
    corridorUseCases: [
      "Mayfair & Prime Central London Rightmove/Zoopla instant lead triage into Reapit/Alto",
      "Canary Wharf fintech & B2B compliance workflow orchestration in eu-west-2",
      "Harley Street medical & dental intake automation under UK GDPR Article 22",
    ],
    webAdvantageNote: "ICO/UK-GDPR-clean Next.js websites built without bloated cookie banners or slow WordPress themes.",
  },
  uk: {
    crmStack: "HubSpot, Salesforce, Reapit, Alto, Xero & AWS London (eu-west-2)",
    corridorUseCases: [
      "Nationwide property & financial services CRM synchronization with TPS/Ofcom alignment",
      "n8n back-office invoice processing synced cleanly with Xero and UK ERP tooling",
      "Fast Next.js UK conversion sites engineered for British B2B & service buyers",
    ],
  },
  "new-york": {
    crmStack: "Salesforce, HubSpot, Follow Up Boss, Stripe & AWS us-east-1 VPCs",
    corridorUseCases: [
      "Manhattan luxury brokerage speed-to-lead synced bi-directionally with Follow Up Boss",
      "Midtown financial, RIA & legal intake pipelines built with strict audit logs",
      "60 FPS Three.js WebGL & Next.js conversion websites for high-ticket NYC brands",
    ],
  },
  miami: {
    crmStack: "Follow Up Boss, Salesforce, GoHighLevel, Meta WhatsApp Cloud API & HubSpot",
    corridorUseCases: [
      "Brickell & Miami Beach pre-construction bilingual EN/ES buyer capture",
      "Coral Gables med-spa appointment automation with FL §934 consent rules",
      "High-converting EN/ES Next.js real estate & concierge web flagships",
    ],
  },
  "los-angeles": {
    crmStack: "Follow Up Boss, HubSpot, Shopify, Zendesk & AWS us-west-2 VPCs",
    corridorUseCases: [
      "Beverly Hills & Malibu real estate + med-spa intake with CCPA/§632 safeguards",
      "D2C lifestyle brand retention, support RAG chat & Shopify automation",
      "Editorial Next.js & Three.js 3D showcase websites engineered for luxury buyers",
    ],
  },
  texas: {
    crmStack: "ServiceTitan, Housecall Pro, Follow Up Boss, Salesforce, AthenaHealth & HubSpot",
    corridorUseCases: [
      "Dallas & Austin commercial home-service job dispatch synced to ServiceTitan",
      "Houston medical clinics HIPAA-isolated VPC intake & patient booking flows",
      "B2B industrial & SaaS internal portals built with Next.js + FastAPI",
    ],
  },
  us: {
    crmStack: "Salesforce, HubSpot, Follow Up Boss, ServiceTitan & AWS US-East/West VPCs",
    corridorUseCases: [
      "Multi-state CRM workflow orchestration replacing costly Zapier/Make enterprise tiers",
      "TCPA 1-to-1 consent logging, AEO schema markup & AI RAG knowledge assistants",
      "Custom Next.js SaaS, real estate & B2B conversion websites ($1,000+ fixed sprints)",
    ],
  },
  dubai: {
    crmStack: "Salesforce, HubSpot, PropSpace, Zoho CRM & UAE PDPL-Aligned Cloud VPCs",
    corridorUseCases: [
      "DIFC, Downtown Dubai & Palm Jumeirah off-plan investor capture via WhatsApp + CRM",
      "Multilingual EN/Arabic property & clinic scheduling pipelines under TDRA/PDPL rules",
      "Luxury Next.js & 3D WebGL web flagships (see live Dubai build at acpdubai.com)",
    ],
    webAdvantageNote: "Proven in UAE production (acpdubai.com)—built for international HNW capital mobile conversion.",
  },
  germany: {
    crmStack: "HubSpot, Pipedrive, Personio, SAP, DATEV & Frankfurt (eu-central-1) VPCs",
    corridorUseCases: [
      "Munich & Baden-Württemberg Mittelstand B2B quote & ERP/DATEV workflow automation",
      "Berlin SaaS inbound trial routing & CRM enrichment in strict Frankfurt VPCs",
      "BDSG privacy-clean Next.js B2B websites with zero invasive third-party trackers",
    ],
    webAdvantageNote: "Privacy-clean Next.js architecture engineered for German BDSG/GDPR expectations and fast B2B speed.",
  },
  netherlands: {
    crmStack: "HubSpot, Pipedrive, Exact Online, Shopify & EU-Central/Amsterdam VPCs",
    corridorUseCases: [
      "Amsterdam Zuidas fintech & Rotterdam maritime logistics workflow automation",
      "AVG/GDPR-compliant WhatsApp/CRM order status & customer service triage",
      "High-speed bilingual Dutch/English Next.js conversion websites & custom portals",
    ],
  },
  paris: {
    crmStack: "HubSpot, Salesforce, Pennylane, OVHcloud / AWS Paris (eu-west-3) VPCs",
    corridorUseCases: [
      "La Défense enterprise CRM/ERP sync hosted strictly on Paris/Frankfurt EU servers",
      "8th Arrondissement luxury hospitality & bilingual concierge web + booking pipelines",
      "CNIL / EU AI Act Art. 50-compliant Next.js websites & grounded AI assistants",
    ],
  },
  france: {
    crmStack: "HubSpot, Salesforce, OVHcloud / AWS eu-west-3 (Paris) & EU APIs",
    corridorUseCases: [
      "EU-hosted n8n document & invoice automation replacing SaaS task bloat",
      "Multilingual French/English customer portals & RAG assistants hosted in Europe",
      "Fast Next.js corporate & hospitality websites compliant with CNIL & RGPD",
    ],
  },
  europe: {
    crmStack: "HubSpot, Salesforce, Pipedrive, SAP & AWS Paris/Frankfurt EU VPCs",
    corridorUseCases: [
      "Cross-border EU n8n orchestration hosted in eu-central-1 & eu-west-3",
      "Multilingual GDPR Art. 22 & EU AI Act Art. 50-ready portals and workflows",
      "Sub-second privacy-first Next.js websites across France, Netherlands & Germany",
    ],
  },
};

function deriveCurrencyPricing(loc: CanonicalLocationMeta) {
  const w = loc.wholesaleRate;
  if (w.includes("£")) {
    return {
      currencyWebStarting: "£1,200",
      currencyPilotPrice: "£1,200",
      currencySprintRange: "£2,500 – £12,000+",
      currencyWebAiRange: "£2,000 – £8,500",
      currencyPortalRange: "£4,500 – £25,000+",
    };
  }
  if (w.includes("AED")) {
    return {
      currencyWebStarting: "AED 4,000",
      currencyPilotPrice: "AED 5,000",
      currencySprintRange: "AED 8,000 – AED 35,000+",
      currencyWebAiRange: "AED 7,500 – AED 24,000",
      currencyPortalRange: "AED 15,000 – AED 65,000+",
    };
  }
  if (w.includes("€")) {
    return {
      currencyWebStarting: "€1,000",
      currencyPilotPrice: "€1,500",
      currencySprintRange: "€2,500 – €14,000+",
      currencyWebAiRange: "€2,200 – €9,000",
      currencyPortalRange: "€4,500 – €28,000+",
    };
  }
  if (w.includes("$")) {
    return {
      currencyWebStarting: "$1,000",
      currencyPilotPrice: "$1,500",
      currencySprintRange: "$3,000 – $15,000+",
      currencyWebAiRange: "$2,200 – $9,500",
      currencyPortalRange: "$5,000 – $30,000+",
    };
  }
  return {
    currencyWebStarting: "₹50,000",
    currencyPilotPrice: "₹25,000",
    currencySprintRange: "₹35,000 – ₹1,50,000+",
    currencyWebAiRange: "₹85,000 – ₹1,75,000",
    currencyPortalRange: "₹1,50,000 – ₹3,50,000+",
  };
}

export function getLocationAutomationPath(cityKey: string): string {
  if (cityKey === "delhi") return "/ai-automation-agency-delhi";
  if (cityKey === "fr/agent-vocal-ia") return "/locations/france/ai-automation";
  return `/locations/${cityKey}/ai-automation`;
}

export function getLocationWebPath(cityKey: string): string {
  if (cityKey === "delhi") return "/ai-web-agency-delhi";
  if (cityKey === "fr/agent-vocal-ia") return "/locations/france/ai-web-agency";
  return `/locations/${cityKey}/ai-web-agency`;
}

export function getAllDynamicLocationSpokeCities(): string[] {
  return Object.keys(CANONICAL_LOCATIONS_REGISTRY).filter(
    (k) => k !== "delhi" && k !== "fr/agent-vocal-ia"
  );
}

export function getLocationSpokeProfile(cityKey: string): {
  meta: CanonicalLocationMeta;
  spoke: LocationSpokeProfile;
} | null {
  const meta = CANONICAL_LOCATIONS_REGISTRY[cityKey];
  if (!meta) return null;

  const shortName = SHORT_NAMES[cityKey] || meta.locationName;
  const pricing = deriveCurrencyPricing(meta);
  const ov = CUSTOM_OVERRIDES[cityKey] || {};

  const spoke: LocationSpokeProfile = {
    key: cityKey,
    shortName,
    ...pricing,
    crmStack:
      ov.crmStack ||
      "HubSpot, Salesforce, Zoho CRM, LeadSquared, WhatsApp Cloud API & Custom REST APIs",
    automationPriorities: [
      {
        title: `Self-Hosted n8n Workflows in ${shortName}`,
        metric: "70–85% SaaS Savings",
        desc: `Dockerized n8n + Redis worker queues replacing recurring Zapier/Make task fees, engineered for ${meta.complianceLabel} data residency.`,
      },
      {
        title: "Bi-Directional CRM & Lead Attribution",
        metric: "< 2s Pipeline Sync",
        desc: "Captures every ad webhook, form fill, and portal inquiry cleanly—deduplicating leads and pushing 14 structured fields straight to sales teams.",
      },
      {
        title: "WhatsApp Cloud API & Client Notifications",
        metric: "0% BSP Markup",
        desc: `Direct Meta Cloud API flows delivering instant brochures, payment reminders, and ${meta.languages} follow-ups with zero third-party surcharge.`,
      },
      {
        title: "Custom Internal AI Portals & Document OCR",
        metric: "100% Client Git IP",
        desc: "Focused Next.js 16 + Python FastAPI tools, RBAC approval apps, and 97%+ accurate PDF/invoice extraction when spreadsheets hit a wall.",
      },
    ],
    corridorUseCases: ov.corridorUseCases || [
      `Automated B2B lead routing, calendar booking & CRM hygiene across ${shortName}`,
      `Direct WhatsApp Cloud API & email follow-up pipelines compliant with ${meta.complianceLabel}`,
      `Custom internal software portals & analytics views replacing fragmented spreadsheets`,
    ],
    webAdvantageNote:
      ov.webAdvantageNote ||
      `Static-first Next.js architecture engineered for rapid mobile loading and clean schema indexing across ${shortName}.`,
  };

  return { meta, spoke };
}
