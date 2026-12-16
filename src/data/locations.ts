export interface LocationFaq {
  q: string;
  a: string;
}

export interface LocationCorridor {
  name: string;
  focus: string;
  desc: string;
}

export interface LocationCapability {
  title: string;
  subtitle: string;
  metric: string;
  tag: string;
  desc: string;
}

export interface CanonicalLocationMeta {
  slug: string;
  locationName: string;
  title: string;
  h1: string;
  h1Highlight: string;
  directSummary: string;
  regionGroup: "india" | "international";
  country: string;
  didCode: string;
  telecomCarriers: string;
  complianceLabel: string;
  languages: string;
  wholesaleRate: string;
  turnkeyRange: string;
  rankingSlug: string;
  rankingLabel: string;
}

export interface FullRegionalHubProfile extends CanonicalLocationMeta {
  badge: string;
  subtitle: string;
  corridors: LocationCorridor[];
  capabilities: LocationCapability[];
  localSpecs: { label: string; value: string; note: string }[];
  verticalFocus: { title: string; location: string; desc: string }[];
  faqs: LocationFaq[];
}

export const CANONICAL_LOCATIONS_REGISTRY: Record<string, CanonicalLocationMeta> = {
  delhi: {
    slug: "/delhi",
    locationName: "Delhi NCR",
    title: "AI Automation & Voice Agent Agency in Delhi NCR | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Delhi NCR.",
    directSummary:
      "DestiX AI builds production AI workflow automation, sub-500ms voice agents, WhatsApp Cloud API systems, and Next.js digital platforms in Delhi NCR. Headquartered in Connaught Place, New Delhi (+91-11 / +91-124), every build runs in client-owned VPC infrastructure with TRAI DLT 140/160 compliance and audited 435ms median latency.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-11 / +91-124 PRI",
    telecomCarriers: "Tata Tele & Airtel Enterprise PRI Trunks",
    complianceLabel: "TRAI TCCCPR 140/160 • DLT Registered • DPDP Act 2023",
    languages: "English, Hindi & Urban Hinglish",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Turnkey Systems ₹35,000 – ₹1,50,000",
    rankingSlug: "/rankings/best-ai-voice-agents-delhi-ncr",
    rankingLabel: "Delhi NCR Voice AI Vendor Comparison (2026 Audit)",
  },
  gurugram: {
    slug: "/gurugram",
    locationName: "Gurugram & Haryana",
    title: "AI Automation & Voice Agent Agency in Gurugram & Haryana | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Gurugram & Haryana.",
    directSummary:
      "DestiX AI engineers enterprise AI automation and sub-500ms voice telephony for Cyber City, Golf Course Road, Sohna Road, and Faridabad. Systems connect n8n pipelines, CRM calendars, WhatsApp Business API, and +91-124 PRI trunks under HRERA and TRAI DLT rules.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-124 Gurugram DIDs",
    telecomCarriers: "Airtel & Tata Tele NCR Edge Trunks",
    complianceLabel: "HRERA Real Estate Guardrails • TRAI DLT",
    languages: "English, Corporate Hinglish & Hindi",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Enterprise CRM + Voice ₹40,000+/sprint",
    rankingSlug: "/rankings/best-ai-voice-agency-gurugram",
    rankingLabel: "Gurugram Voice AI Vendor Comparison",
  },
  noida: {
    slug: "/noida",
    locationName: "Noida & Uttar Pradesh",
    title: "AI Automation & Voice Agent Agency in Noida & Uttar Pradesh | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Noida & Uttar Pradesh.",
    directSummary:
      "DestiX AI delivers AI workflow orchestration, bilingual Hindi/English voice agents, and WhatsApp lead automation across Noida Sector 62, Noida Expressway, Sector 150, and Greater Noida, operating on local +91-120 SIP trunks with UP-RERA and HubSpot/Zoho integration.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-120 Noida DIDs",
    telecomCarriers: "Airtel PRI & Exotel North India",
    complianceLabel: "UP-RERA Lead Compliance • TRAI DLT",
    languages: "English, Hindi & Formal Hindustani",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Turnkey Builds from ₹35,000",
    rankingSlug: "/rankings/best-ai-voice-agency-noida",
    rankingLabel: "Noida Voice AI Vendor Comparison",
  },
  mumbai: {
    slug: "/mumbai",
    locationName: "Mumbai & Maharashtra",
    title: "AI Automation & Voice Agent Agency in Mumbai & Maharashtra | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Mumbai & Maharashtra.",
    directSummary:
      "DestiX AI architects sovereign AI workflow automation and low-latency voice agents for Bandra Kurla Complex (BKC), Worli, Lower Parel, and Thane. Hosted in AWS Mumbai (ap-south-1) on +91-22 PRI trunks with Marathi, Hindi, and English fluency under MahaRERA and RBI guidelines.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-22 Mumbai PRI",
    telecomCarriers: "AWS ap-south-1 • Tata Tele & Airtel PRI",
    complianceLabel: "MahaRERA • TRAI DLT 140/160 • DPDP Act 2023",
    languages: "English, Hindi & Marathi",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Enterprise Builds from ₹40,000",
    rankingSlug: "/rankings/best-ai-voice-agency-mumbai",
    rankingLabel: "Mumbai Voice AI Vendor Comparison",
  },
  pune: {
    slug: "/pune",
    locationName: "Pune & Western Maharashtra",
    title: "AI Automation & Voice Agent Agency in Pune & Maharashtra | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Pune & Maharashtra.",
    directSummary:
      "DestiX AI builds n8n CRM pipelines, autonomous outbound voice systems, and custom web applications for Hinjawadi SaaS companies, Baner/Kharadi real estate developers, and Chakan industrial B2B operators on local +91-20 SIP lines.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-20 Pune DIDs",
    telecomCarriers: "AWS Mumbai Local • Exotel / Tata Tele SIP",
    complianceLabel: "MahaRERA • DPDP Act 2023 • TRAI DLT",
    languages: "Marathi, Hindi & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Custom Sprints from ₹35,000",
    rankingSlug: "/rankings/best-ai-voice-agency-pune",
    rankingLabel: "Pune Voice AI Vendor Comparison",
  },
  bengaluru: {
    slug: "/bengaluru",
    locationName: "Bengaluru & Karnataka",
    title: "AI Automation & Voice Agent Agency in Bengaluru & Karnataka | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Bengaluru & Karnataka.",
    directSummary:
      "DestiX AI engineers self-hosted n8n automations, Shopify D2C COD confirmation voice agents, SaaS demo schedulers, and fintech KYC verification pipelines for Koramangala, Indiranagar, and Whitefield teams over Exotel and Airtel +91-80 SIP interconnects.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-80 Bengaluru DIDs",
    telecomCarriers: "Exotel Native Peering • Airtel Enterprise SIP",
    complianceLabel: "TRAI DLT • DPDP Act 2023 • Karnataka RERA",
    languages: "English, Kannada, Hindi & Hinglish",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • SaaS/D2C Systems ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-bengaluru",
    rankingLabel: "Bengaluru Voice AI Vendor Comparison",
  },
  hyderabad: {
    slug: "/hyderabad",
    locationName: "Hyderabad & Telangana",
    title: "AI Automation & Voice Agent Agency in Hyderabad & Telangana | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Hyderabad & Telangana.",
    directSummary:
      "DestiX AI deploys private VPC n8n automation, SaaS qualification voice agents, and healthcare scheduling systems across HITEC City, Gachibowli, and Financial District using AWS Hyderabad (ap-south-2) compute and +91-40 telecom lines.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-40 Hyderabad DIDs",
    telecomCarriers: "AWS ap-south-2 Hyderabad • Airtel & Jio SIP",
    complianceLabel: "TS-RERA • TRAI DLT • DPDP Act 2023",
    languages: "Telugu, Dakhini Hindi & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Enterprise Sprints ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-hyderabad",
    rankingLabel: "Hyderabad Voice AI Vendor Comparison",
  },
  chennai: {
    slug: "/chennai",
    locationName: "Chennai & Tamil Nadu",
    title: "AI Automation & Voice Agent Agency in Chennai & Tamil Nadu | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Chennai & Tamil Nadu.",
    directSummary:
      "DestiX AI architects Tamil/Tanglish/English AI voice systems, WhatsApp logistics coordination, and CRM workflow automation for OMR SaaS corridors, Guindy enterprises, and Sriperumbudur industrial hubs over +91-44 SIP trunks.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-44 Chennai DIDs",
    telecomCarriers: "Airtel South Hub • Tata Tele SIP",
    complianceLabel: "TNRERA • TRAI DLT • DPDP Act 2023",
    languages: "Tamil, Tanglish & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Turnkey Sprints ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-chennai",
    rankingLabel: "Chennai Voice AI Vendor Comparison",
  },
  chandigarh: {
    slug: "/chandigarh",
    locationName: "Chandigarh & Tricity",
    title: "AI Automation & Voice Agent Agency in Chandigarh & Tricity | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Chandigarh & Tricity.",
    directSummary:
      "DestiX AI builds trilingual Punjabi, Hindi, and English AI voice qualification, CRM automation, and NRI inquiry capture systems across Chandigarh, Mohali IT City, and Panchkula on verified +91-172 telecom trunks.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-172 Tricity DIDs",
    telecomCarriers: "Airtel PRI & Tata Tele North",
    complianceLabel: "TRAI DLT 140/160 • Punjab/Haryana RERA",
    languages: "Punjabi, Hindi & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Custom Systems ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agent-agencies-india",
    rankingLabel: "India Voice AI Vendor Comparison",
  },
  jaipur: {
    slug: "/jaipur",
    locationName: "Jaipur & Rajasthan",
    title: "AI Automation & Voice Agent Agency in Jaipur & Rajasthan | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Jaipur & Rajasthan.",
    directSummary:
      "DestiX AI delivers bilingual concierge voice systems, hospitality WhatsApp automation, and export/D2C n8n CRM integrations for heritage resorts, luxury real estate, and Sitapura B2B operators across Jaipur and Rajasthan.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-141 Jaipur DIDs",
    telecomCarriers: "Airtel & Tata Tele Rajasthan SIP",
    complianceLabel: "RAJ-RERA • TRAI DLT • DPDP Act 2023",
    languages: "Hindi, English & Rajasthani Nuance",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Custom Builds ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agent-agencies-india",
    rankingLabel: "India Voice AI Vendor Comparison",
  },
  lucknow: {
    slug: "/lucknow",
    locationName: "Lucknow & Uttar Pradesh",
    title: "AI Automation & Voice Agent Agency in Lucknow & UP | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Lucknow & UP.",
    directSummary:
      "DestiX AI engineers formal Hindustani, Hindi, and English voice receptionists, patient booking automation, and CRM workflows across Gomti Nagar, Hazratganj, and Kanpur/UP commercial corridors on +91-522 lines.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-522 Lucknow DIDs",
    telecomCarriers: "Airtel & Tata Tele UP East SIP",
    complianceLabel: "UP-RERA • TRAI DLT 140/160",
    languages: "Hindi, Formal Hindustani & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Custom Builds ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-uttar-pradesh",
    rankingLabel: "Uttar Pradesh Voice AI Comparison",
  },
  gujarat: {
    slug: "/gujarat",
    locationName: "Gujarat (Ahmedabad, GIFT City & Surat)",
    title: "AI Automation & Voice Agent Agency in Gujarat (Ahmedabad, GIFT City & Surat) | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Gujarat.",
    directSummary:
      "DestiX AI builds sovereign n8n workflow automation, Gujarati/Hindi/English AI voice agents, WhatsApp B2B catalogs, and Next.js platforms across Ahmedabad (SG Highway & Prahlad Nagar), GIFT City IFSC fintech desks, Surat diamond/textile corridors, and Vadodara industrial operations.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-79 Ahmedabad / +91-261 Surat",
    telecomCarriers: "Airtel Enterprise PRI & Tata Tele West SIP",
    complianceLabel: "GIFT City IFSCA Data Security • GujRERA • TRAI DLT • DPDP 2023",
    languages: "Gujarati, Hindi & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Full Automation & Voice ₹40,000+/sprint",
    rankingSlug: "/rankings/best-ai-voice-agency-gujarat",
    rankingLabel: "Gujarat Voice AI Vendor Comparison",
  },
  "northeast-india": {
    slug: "/northeast-india",
    locationName: "Northeast India (Guwahati & Shillong)",
    title: "AI Automation & Voice Agent Agency in Northeast India (Guwahati & Shillong) | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Northeast India.",
    directSummary:
      "DestiX AI deploys 24/7 multilingual AI voice receptionists, WhatsApp booking flows, and n8n/CRM automation for Guwahati commercial centers, Kaziranga/Shillong hospitality groups, regional hospital networks, and Siliguri-Northeast logistics corridors on +91-361 SIP lines.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-361 Guwahati DIDs",
    telecomCarriers: "Airtel East Enterprise SIP & Exotel Edge Routing",
    complianceLabel: "TRAI TCCCPR 140/160 • DPDP Act 2023",
    languages: "Assamese, Bengali, Hindi & Indian English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Turnkey Hospitality/Clinic Builds ₹35,000+",
    rankingSlug: "/rankings/best-ai-voice-agent-agencies-india",
    rankingLabel: "India Voice AI Vendor Comparison",
  },
  "north-india": {
    slug: "/north-india",
    locationName: "North India",
    title: "AI Automation & Voice Agent Agency in North India | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "North India.",
    directSummary:
      "DestiX AI serves multi-city enterprises across Delhi NCR, Gurugram, Noida, Chandigarh, Jaipur, and Lucknow with unified n8n automation, multilingual Hindi/Hinglish/Punjabi voice telephony, WhatsApp dispatch, and technical AEO.",
    regionGroup: "india",
    country: "India",
    didCode: "+91-11 / 124 / 120 / 172 / 141",
    telecomCarriers: "Tata Tele & Airtel North India PRI Mesh",
    complianceLabel: "TRAI DLT 140/160 • Regional RERA • DPDP Act 2023",
    languages: "Hindi, Hinglish, Punjabi & English",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Multi-Branch Systems ₹50,000+",
    rankingSlug: "/rankings/best-ai-voice-agent-agencies-india",
    rankingLabel: "India Voice AI Vendor Comparison",
  },
  india: {
    slug: "/india",
    locationName: "India",
    title: "AI Automation & Voice Agent Agency in India | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "India.",
    directSummary:
      "DestiX AI is a New Delhi AI automation and voice systems engineering agency building sovereign n8n CRM workflows, sub-500ms TRAI DLT-compliant voice agents, direct WhatsApp Cloud API systems, and technical AEO/GEO across India with AWS Mumbai/Hyderabad hosting.",
    regionGroup: "india",
    country: "India",
    didCode: "+91 Pan-India Virtual & PRI DIDs",
    telecomCarriers: "Tata Tele, Airtel PRI, Jio & Exotel SIP",
    complianceLabel: "TRAI 140/160 • DPDP Act 2023 • 0% Meta API Markup",
    languages: "English, Hindi, Hinglish, Marathi, Tamil, Telugu, Kannada, Gujarati, Bengali",
    wholesaleRate: "₹3.50 – ₹5.50/min",
    turnkeyRange: "Pilot ₹25,000 • Growth Automation ₹15k–₹40k/mo",
    rankingSlug: "/rankings/best-ai-voice-agent-agencies-india",
    rankingLabel: "India Voice AI Vendor Comparison (2026 Audit)",
  },
  london: {
    slug: "/london",
    locationName: "London",
    title: "AI Automation & Voice Agent Agency in London | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "London.",
    directSummary:
      "DestiX AI engineers enterprise workflow automation, Ofcom-compliant sub-500ms British voice agents, Rightmove/Zoopla speed-to-lead, and bespoke Next.js platforms for Mayfair wealth desks, Canary Wharf fintech, and Harley Street medical clinics.",
    regionGroup: "international",
    country: "United Kingdom",
    didCode: "+44 (20) London Local DIDs",
    telecomCarriers: "BT Wholesale & Gamma Telecom SIP Trunks",
    complianceLabel: "Ofcom CLI • UK GDPR Art. 22 • ICO Data Protection",
    languages: "British RP & Regional UK Accents",
    wholesaleRate: "£0.045 – £0.065/min",
    turnkeyRange: "Pilot from £1,200 • Sovereign Builds £2,500+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "London & UK Voice AI Vendor Comparison",
  },
  uk: {
    slug: "/uk",
    locationName: "United Kingdom",
    title: "AI Automation & Voice Agent Agency in the United Kingdom | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in the",
    h1Highlight: "United Kingdom.",
    directSummary:
      "DestiX AI delivers UK GDPR Article 22-aligned workflow automation, private EU/UK-West VPC voice agents (+44 carrier trunks), CRM pipeline automation, and AEO engineering across London, Manchester, Birmingham, and Edinburgh.",
    regionGroup: "international",
    country: "United Kingdom",
    didCode: "+44 UK Geographic DIDs",
    telecomCarriers: "Gamma Telecom, BT & Twilio UK Edge",
    complianceLabel: "Ofcom • UK GDPR • TPS Screening",
    languages: "British English (RP & Regional)",
    wholesaleRate: "£0.045 – £0.065/min",
    turnkeyRange: "Fixed Engineering Sprints + £0.045/min Pass-Through",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "London & UK Voice AI Vendor Comparison",
  },
  "new-york": {
    slug: "/new-york",
    locationName: "New York City",
    title: "AI Automation & Voice Agent Agency in New York City | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "New York City.",
    directSummary:
      "DestiX AI builds high-speed CRM/n8n automations, STIR/SHAKEN Level-A attested AI voice systems, and WebGL/Next.js flagships for Manhattan luxury brokerages, wealth managers, and B2B SaaS teams over +1-212 and +1-917 interconnects.",
    regionGroup: "international",
    country: "United States",
    didCode: "+1 (212) / (917) NYC DIDs",
    telecomCarriers: "Telnyx & Twilio US-East Elastic SIP",
    complianceLabel: "FCC TCPA • STIR/SHAKEN A-Level • NY SHIELD",
    languages: "American English & Spanish",
    wholesaleRate: "~$0.065/min",
    turnkeyRange: "Pilot $1,500 • Enterprise Sprints $3,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-new-york",
    rankingLabel: "New York Voice AI Vendor Comparison",
  },
  miami: {
    slug: "/miami",
    locationName: "Miami & South Florida",
    title: "AI Automation & Voice Agent Agency in Miami & South Florida | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Miami & South Florida.",
    directSummary:
      "DestiX AI deploys bilingual English and Spanish voice agents, WhatsApp investor qualification, and Follow Up Boss CRM automation for Brickell, Coral Gables, and Miami Beach brokerages and elective healthcare clinics on +1-305 trunks.",
    regionGroup: "international",
    country: "United States",
    didCode: "+1 (305) / (786) Miami DIDs",
    telecomCarriers: "Twilio & Telnyx US-East Routing",
    complianceLabel: "FCC TCPA • FL §934 Two-Party Disclosure • STIR/SHAKEN",
    languages: "Bilingual US English & Latin American Spanish",
    wholesaleRate: "~$0.065/min",
    turnkeyRange: "Pilot $1,500 • Bilingual CRM + Voice $3,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-miami-florida",
    rankingLabel: "Miami & Florida Voice AI Vendor Comparison",
  },
  "los-angeles": {
    slug: "/los-angeles",
    locationName: "Los Angeles",
    title: "AI Automation & Voice Agent Agency in Los Angeles & California | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Los Angeles.",
    directSummary:
      "DestiX AI delivers AI automation workflows, CCPA-conscious voice triage, and custom 3D digital flagships for Beverly Hills/Malibu real estate teams, aesthetics clinics, and media production agencies over +1-310 / +1-213 US-West lines.",
    regionGroup: "international",
    country: "United States",
    didCode: "+1 (310) / (213) LA DIDs",
    telecomCarriers: "Telnyx & Twilio US-West (Oregon/California)",
    complianceLabel: "CCPA • California Two-Party Call Consent • TCPA",
    languages: "American English & Spanish",
    wholesaleRate: "~$0.065/min",
    turnkeyRange: "Pilot $1,500 • Custom Sprints $3,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-los-angeles",
    rankingLabel: "Los Angeles Voice AI Vendor Comparison",
  },
  texas: {
    slug: "/texas",
    locationName: "Texas (Austin, Dallas & Houston)",
    title: "AI Automation & Voice Agent Agency in Texas (Austin, Dallas & Houston) | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Texas.",
    directSummary:
      "DestiX AI builds n8n operational workflows, HIPAA-ready clinic pipelines, and outbound/inbound AI voice infrastructure for Austin SaaS, Dallas commercial real estate, and Houston B2B operators across +1-512, +1-214, and +1-713 trunks.",
    regionGroup: "international",
    country: "United States",
    didCode: "+1 512 / +1 214 / +1 713",
    telecomCarriers: "Telnyx Dallas Edge & Twilio US Elastic SIP",
    complianceLabel: "FCC TCPA • STIR/SHAKEN Level A • Texas One-Party Consent • HIPAA Ready",
    languages: "American English & Spanish",
    wholesaleRate: "~$0.065/min",
    turnkeyRange: "Pilot $1,500 • Sovereign Builds $3,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-dallas",
    rankingLabel: "Dallas & Texas Voice AI Comparison",
  },
  us: {
    slug: "/us",
    locationName: "United States",
    title: "AI Automation & Voice Agent Agency in the United States | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in the",
    h1Highlight: "United States.",
    directSummary:
      "DestiX AI architects sovereign AI workflow automation, STIR/SHAKEN A-level voice agents, HIPAA-ready clinical pipelines, and technical AEO systems hosted in client AWS US-East/US-West accounts with ~$0.065/min wholesale pass-through rates.",
    regionGroup: "international",
    country: "United States",
    didCode: "+1 US National Local & Toll-Free",
    telecomCarriers: "Twilio & Telnyx Elastic SIP Trunks",
    complianceLabel: "FCC TCPA 1-to-1 Consent • STIR/SHAKEN A • HIPAA Ready",
    languages: "US English & Bilingual Spanish",
    wholesaleRate: "~$0.065/min",
    turnkeyRange: "Pilot $1,500 • Enterprise Sprints $3,000+",
    rankingSlug: "/rankings/best-ai-voice-agent-agencies-usa",
    rankingLabel: "USA Voice AI Vendor Comparison (2026 Audit)",
  },
  dubai: {
    slug: "/dubai",
    locationName: "Dubai & UAE",
    title: "AI Automation & Voice Agent Agency in Dubai & UAE | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Dubai & UAE.",
    directSummary:
      "DestiX AI engineers off-plan investor speed-to-lead, Gulf Arabic & English bilingual AI voice agents, automated WhatsApp portfolio delivery, and 3D WebGL real estate platforms for DIFC, Downtown Dubai, and Palm Jumeirah over +971-4 compliant routes.",
    regionGroup: "international",
    country: "United Arab Emirates",
    didCode: "+971 (4) Dubai Local DIDs",
    telecomCarriers: "Etisalat (e&) & du Compliant Interconnects",
    complianceLabel: "UAE TDRA • UAE PDPL Federal Decree-Law No. 45",
    languages: "English & Arabic (Gulf / Levantine)",
    wholesaleRate: "AED 0.25 – 0.35/min",
    turnkeyRange: "Pilot AED 5,000 • Luxury Stack AED 15,000+",
    rankingSlug: "/rankings/best-ai-voice-agency-dubai-uae",
    rankingLabel: "Dubai & UAE Voice AI Vendor Comparison",
  },
  paris: {
    slug: "/paris",
    locationName: "Paris",
    title: "AI Automation & Voice Agent Agency in Paris | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Paris.",
    directSummary:
      "DestiX AI builds EU-sovereign n8n workflows, French & English bilingual AI voice agents, and Next.js luxury platforms for La Défense enterprises, 8th Arrondissement private firms, and hospitality brands on +33-1 SIP trunks.",
    regionGroup: "international",
    country: "France",
    didCode: "+33 (1) Paris Local DIDs",
    telecomCarriers: "EU Paris/Frankfurt VPC • Orange / Twilio EU SIP",
    complianceLabel: "CNIL • GDPR Art. 22 • EU AI Act Art. 50 Transparency",
    languages: "French & English Bilingual",
    wholesaleRate: "€0.035 – €0.045/min",
    turnkeyRange: "EU Sovereign Sprint €1,800+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "European & UK Voice AI Comparison",
  },
  france: {
    slug: "/france",
    locationName: "France",
    title: "AI Automation & Voice Agent Agency in France | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "France.",
    directSummary:
      "DestiX AI deploys ARCEP-aware telephony, EU-hosted n8n CRM orchestration, and native French/English AI voice assistants compliant with CNIL rules and EU AI Act Article 50 disclosure.",
    regionGroup: "international",
    country: "France",
    didCode: "+33 French Geographic DIDs",
    telecomCarriers: "OVHcloud / AWS eu-west-3 (Paris) & eu-central-1",
    complianceLabel: "ARCEP • CNIL • GDPR Art. 22 • EU AI Act Art. 50",
    languages: "French & English",
    wholesaleRate: "€0.035 – €0.045/min",
    turnkeyRange: "Pilot €1,500 • Sovereign EU Stack €2,500+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "European & UK Voice AI Comparison",
  },
  "fr/agent-vocal-ia": {
    slug: "/fr/agent-vocal-ia",
    locationName: "France (FR)",
    title: "Services d'Automatisation IA & Agents Vocaux en France | DestiX AI",
    h1: "Services d'Automatisation IA & Agents Vocaux en",
    h1Highlight: "France.",
    directSummary:
      "DestiX AI conçoit des workflows n8n souverains, des agents vocaux IA bilingues français/anglais à latence < 500ms, et des architectures web Next.js hébergées en Europe (Paris / Francfort) en conformité RGPD, CNIL, ARCEP et EU AI Act Art. 50.",
    regionGroup: "international",
    country: "France",
    didCode: "+33 (1) Numéros Français",
    telecomCarriers: "VPC UE Paris/Francfort • SIP Orange & Twilio EU",
    complianceLabel: "RGPD Art. 22 • CNIL • ARCEP • EU AI Act Art. 50",
    languages: "Français & Anglais",
    wholesaleRate: "0,035 € – 0,045 €/min",
    turnkeyRange: "Pilote 1 500 € • Infrastructure Souveraine 2 500 €+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "Comparatif Architecture Vocale Europe",
  },
  netherlands: {
    slug: "/netherlands",
    locationName: "Netherlands (Amsterdam & Rotterdam)",
    title: "AI Automation & Voice Agent Agency in the Netherlands (Amsterdam & Rotterdam) | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in the",
    h1Highlight: "Netherlands.",
    directSummary:
      "DestiX AI engineers GDPR-sovereign n8n workflow automation, native Dutch & English bilingual voice agents, WhatsApp Cloud API systems, and AEO architectures for Amsterdam Zuidas fintechs, Rotterdam maritime/logistics hubs, and Eindhoven SaaS firms over +31-20 SIP lines.",
    regionGroup: "international",
    country: "Netherlands",
    didCode: "+31 (20) Amsterdam / +31 (10) Rotterdam",
    telecomCarriers: "EU Sovereign AWS eu-central-1 / Amsterdam Interconnects",
    complianceLabel: "Autoriteit Persoonsgegevens (AVG/GDPR) • ACM • EU AI Act Art. 50",
    languages: "Dutch (Nederlands) & English Bilingual",
    wholesaleRate: "€0.038 – €0.048/min",
    turnkeyRange: "Pilot €1,500 • Sovereign EU Automation & Voice €2,500+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "European Sovereign AI Systems Audit",
  },
  germany: {
    slug: "/germany",
    locationName: "Germany (Berlin, Munich & Frankfurt)",
    title: "AI Automation & Voice Agent Agency in Germany (Berlin, Munich & Frankfurt) | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Germany.",
    directSummary:
      "DestiX AI deploys Frankfurt eu-central-1 VPC automation clusters, UWG § 7 consent-first German/English AI voice pipelines, ERP/CRM integrations, and technical AEO/GEO for Berlin tech companies, Munich industrial Mittelstand B2B firms, and Frankfurt finance desks on +49 DIDs.",
    regionGroup: "international",
    country: "Germany",
    didCode: "+49 (30) Berlin / +49 (89) Munich / +49 (69) Frankfurt",
    telecomCarriers: "Frankfurt AWS eu-central-1 VPC • Licensed DE SIP Trunks",
    complianceLabel: "BDSG • GDPR Art. 22 • UWG § 7 Consent-First • EU AI Act Art. 50",
    languages: "German (Deutsch) & English Bilingual",
    wholesaleRate: "€0.038 – €0.049/min",
    turnkeyRange: "Pilot €1,500 • Frankfurt Sovereign VPC Build €2,800+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "European Sovereign AI Systems Audit",
  },
  europe: {
    slug: "/europe",
    locationName: "Europe & EU",
    title: "AI Automation & Voice Agent Agency in Europe & EU | DestiX AI",
    h1: "AI Automation & Voice Agent Agency in",
    h1Highlight: "Europe & EU.",
    directSummary:
      "DestiX AI operates a GDPR-sovereign AI automation and multilingual voice engineering practice across France, the Netherlands, Germany, and Switzerland, deploying strict zero-data-retention pipelines in Paris and Frankfurt AWS VPC clusters under EU AI Act Art. 50.",
    regionGroup: "international",
    country: "European Union",
    didCode: "+33 / +31 / +49 / +41 EU DIDs",
    telecomCarriers: "Frankfurt eu-central-1 & Paris eu-west-3 VPCs",
    complianceLabel: "GDPR Art. 22 • BDSG • CNIL • EU AI Act Art. 50",
    languages: "English, French, Dutch & German",
    wholesaleRate: "€0.035 – €0.049/min",
    turnkeyRange: "EU Sovereign Sprint €1,800+",
    rankingSlug: "/rankings/best-ai-voice-agency-uk-london",
    rankingLabel: "European & UK Voice AI Comparison",
  },
};

export const FULL_REGIONAL_HUB_PROFILES: Record<string, FullRegionalHubProfile> = {
  gujarat: {
    ...CANONICAL_LOCATIONS_REGISTRY.gujarat,
    badge: "GUJARAT CORRIDOR • AHMEDABAD SG HWY • GIFT CITY • SURAT",
    subtitle:
      "Autonomous CRM workflows, Gujarati/Hindi/English sub-500ms voice qualification, and zero-markup WhatsApp Business Cloud API systems engineered for GIFT City IFSC finance, Ahmedabad real estate, Surat industrial B2B, and Vadodara enterprises.",
    corridors: [
      {
        name: "GIFT City (IFSC), Gandhinagar",
        focus: "Wealth & Cross-Border Fintech",
        desc: "Compliant voice KYC verification, multilingual investor onboarding, and private VPC n8n automation adhering to strict Indian financial data residency.",
      },
      {
        name: "SG Highway & Prahlad Nagar, Ahmedabad",
        focus: "Real Estate & Healthcare",
        desc: "Sub-45-second outbound speed-to-lead from Meta and property portals in natural Gujarati, Hindi, and English with automated WhatsApp site-visit passes.",
      },
      {
        name: "Ring Road & Vesu, Surat",
        focus: "Diamonds, Textiles & B2B Trade",
        desc: "24/7 WhatsApp dealer catalog quoting, automated GST/ERP dispatch notifications, and multi-language voice order confirmation slashing missed B2B inquiries.",
      },
      {
        name: "Alkapuri & Makarpura, Vadodara",
        focus: "Manufacturing & Industrial B2B",
        desc: "Self-hosted n8n ERP bridges connecting incoming distributor calls, vendor RFQs, and service ticketing straight into SAP, Zoho, or custom SQL portals.",
      },
    ],
    capabilities: [
      {
        title: "AI Workflow & n8n/CRM Automation",
        subtitle: "Zero SaaS Seat Tax • Self-Hosted",
        metric: "-80% Tasks Fee",
        tag: "OPERATING SYSTEM",
        desc: "Private n8n clusters deployed on AWS Mumbai (ap-south-1) syncing Meta leads, IndiaMART/TradeIndia B2B inquiries, Zoho CRM, LeadSquared, and Tally/ERP webhooks in real time.",
      },
      {
        title: "Gujarati, Hindi & English Voice Agents",
        subtitle: "+91-79 / +91-261 PRI SIP Lines",
        metric: "435ms P50",
        tag: "VOICE TELEPHONY",
        desc: "Code-switches fluidly between Gujarati trade terminology, conversational Hindi, and executive English over domestic Tata Tele and Airtel PRI trunks at ₹3.50–₹5.50/min wholesale.",
      },
      {
        title: "WhatsApp Cloud API & Custom 3D Web",
        subtitle: "0% Meta Markup • Next.js + WebGL",
        metric: "< 1s Delivery",
        tag: "OMNICHANNEL WEB",
        desc: "Instant bilingual WhatsApp brochure dispatch, automated COD verification, and high-trust Next.js project websites designed for NRI and domestic HNI buyers.",
      },
      {
        title: "Technical AEO & GEO Visibility",
        subtitle: "Search + AI Overview Grounding",
        metric: "JSON-LD @graph",
        tag: "AI SEARCH",
        desc: "Structured technical schemas and verified specification architecture ensuring ChatGPT, Perplexity, and Google AI Overviews cite your Gujarat enterprise accurately.",
      },
    ],
    localSpecs: [
      { label: "Local Carrier DIDs", value: "+91-79 / +91-261 / +91-265", note: "Ahmedabad, Surat & Vadodara landline + mobile virtual lines" },
      { label: "Cloud Region", value: "AWS ap-south-1 (Mumbai)", note: "<18ms fiber roundtrip to Gujarat enterprise networks" },
      { label: "Compliance Stack", value: "TRAI 140/160 + DPDP 2023", note: "Full DLT Entity/Header registration & GujRERA guardrails" },
      { label: "Published Packages", value: "Pilot ₹25,000 | Sprint ₹40,000+", note: "Wholesale voice minutes ₹3.50–₹5.50/min direct pass-through" },
    ],
    verticalFocus: [
      {
        title: "Ahmedabad & Gandhinagar Real Estate Developers",
        location: "SG Highway, Ambli-Bopal & GIFT City",
        desc: "Qualifies NRI investors (UK/US/UAE) and domestic buyers across ₹1.5 Cr to ₹12 Cr projects in Gujarati, Hindi, and English within 45 seconds of inquiry.",
      },
      {
        title: "Surat Diamond, Textile & B2B Export Houses",
        location: "Varachha, Vesu & Hazira Corridor",
        desc: "Automates dealer order intake, shipment status calls, and instant WhatsApp PDF catalog distribution without hiring extra telecalling shifts.",
      },
      {
        title: "GIFT City IFSC Fintech & Specialty Hospitals",
        location: "Gandhinagar, CIMS Corridor & Vadodara",
        desc: "Handles compliant appointment booking, KYC verification prompts, and structured CRM intake hosted inside client-controlled AWS VPCs.",
      },
    ],
    faqs: [
      {
        q: "Do DestiX AI agents speak natural Gujarati and Hindi/English mixed conversation?",
        a: "Yes. Our voice pipelines support smooth Gujarati, Hindi, and English code-switching tuned for Ahmedabad, Surat, and Vadodara accents, maintaining sub-500ms turn-taking parity on Tata Tele and Airtel PRI trunks.",
      },
      {
        q: "Can DestiX AI automate IndiaMART, Meta Ads, and Zoho/Tally workflows in Gujarat?",
        a: "Yes. Beyond voice agents, we engineer self-hosted n8n automation pipelines that ingest IndiaMART, TradeIndia, Meta Lead Ads, and website inquiries, trigger an instant <45s phone call + WhatsApp catalog message, and log structured records into Zoho CRM or Google Sheets.",
      },
      {
        q: "What is the pricing model for Gujarat businesses?",
        a: "We offer transparent published entry points—starting with a ₹25,000 single-workflow or voice pilot, ₹15,000–₹40,000/month automation retainers, or full sovereign sprint builds from ₹35,000–₹1,50,000 with raw carrier voice minutes billed directly at ₹3.50–₹5.50/min.",
      },
      {
        q: "Is GIFT City fintech data kept inside Indian servers?",
        a: "Yes. Every workflow and voice deployment is containerized in client-owned AWS ap-south-1 (Mumbai) or Hyderabad VPCs with DPDP Act 2023 consent logging and zero multi-tenant data sharing.",
      },
    ],
  },

  "northeast-india": {
    ...CANONICAL_LOCATIONS_REGISTRY["northeast-india"],
    badge: "NORTHEAST INDIA CORRIDOR • GUWAHATI • SHILLONG • SILIGURI",
    subtitle:
      "24/7 multilingual AI voice receptionists, WhatsApp travel & clinic concierge workflows, and regional logistics automation tailored for Assam, Meghalaya, Sikkim, Tripura, and the Siliguri trade gateway.",
    corridors: [
      {
        name: "GS Road & Six Mile, Guwahati",
        focus: "Healthcare, Real Estate & Retail",
        desc: "Zero-hold inbound hospital OPD scheduling, diagnostic lab test reporting, and residential project inquiry triage over +91-361 DIDs.",
      },
      {
        name: "Police Bazar & Laitumkhrah, Shillong",
        focus: "Boutique Hospitality & Tourism",
        desc: "Autonomous reservation handling, helicopter/cab transfer coordination, and instant WhatsApp itinerary dispatch for domestic and international guests.",
      },
      {
        name: "Kaziranga, Jorhat & Upper Assam",
        focus: "Luxury Resorts & Agri-Logistics",
        desc: "24/7 safari and luxury lodge inquiry capture, multilingual voice confirmation, and automated WhatsApp deposit links even outside daytime desk hours.",
      },
      {
        name: "Siliguri & North Bengal Gateway",
        focus: "Distribution, Tea Trade & 3PL",
        desc: "n8n dispatch automation and outbound shipment verification calls connecting Guwahati, Darjeeling, Sikkim, and eastern wholesale hubs.",
      },
    ],
    capabilities: [
      {
        title: "24/7 Hospitality & Clinic Voice Receptionists",
        subtitle: "Zero Unanswered Peak/Night Calls",
        metric: "100% Capture",
        tag: "MULTILINGUAL VOICE",
        desc: "Answers calls within 2 rings across Assamese, Bengali, Hindi, and Indian English—booking hotel stays, diagnostic tests, and OPDs directly into calendar or HMS software.",
      },
      {
        title: "WhatsApp Itinerary & Booking Automation",
        subtitle: "Official Meta Cloud API (0% Markup)",
        metric: "< 5s Dispatch",
        tag: "WHATSAPP SYSTEM",
        desc: "Automatically sends resort lookbooks, room availability grids, clinic directions, and Razorpay/UPI booking links immediately after every caller finishes speaking.",
      },
      {
        title: "n8n CRM & Regional Logistics Pipelines",
        subtitle: "Automated Distributor Coordination",
        metric: "24/7 Sync",
        tag: "WORKFLOW AUTO",
        desc: "Connects Meta Ads, OTA portals, hospital CRMs, and Google Sheets into deterministic n8n flows so high-ticket bookings and B2B dispatches never get lost in manual spreadsheets.",
      },
      {
        title: "High-Conversion Next.js Brand Websites",
        subtitle: "Built for Luxury Stays & Clinics",
        metric: "99+ Lighthouse",
        tag: "WEB ARCHITECTURE",
        desc: "Custom editorial hospitality and healthcare web platforms engineered to convert high-margin domestic & international travelers without WordPress bloat.",
      },
    ],
    localSpecs: [
      { label: "Local Telephony DIDs", value: "+91-361 / +91-364", note: "Guwahati & Shillong verified +91 telecom trunking" },
      { label: "Language Support", value: "Assamese, Bengali, Hindi, English", note: "Multi-dialect acoustic understanding & natural phrasing" },
      { label: "Carrier Compliance", value: "TRAI TCCCPR 140/160", note: "Licensed DLT Entity & Sender ID registration included" },
      { label: "Published Packages", value: "Pilot ₹25,000 | Growth ₹15k–₹40k/mo", note: "Wholesale voice minutes ₹3.50–₹5.50/min" },
    ],
    verticalFocus: [
      {
        title: "Boutique Resorts, Tea Estates & Heritage Hospitality",
        location: "Kaziranga, Shillong, Gangtok & Guwahati",
        desc: "Eliminates lost seasonal inquiries during peak tourist traffic by answering calls immediately and confirming group bookings via WhatsApp.",
      },
      {
        title: "Multi-Specialty Hospitals & Diagnostic Chains",
        location: "GS Road Guwahati & Regional Centers",
        desc: "Manages OPD slot reservations, doctor availability inquiries, and pre-visit fasting instructions cleanly in Hindi, Bengali, Assamese, and English.",
      },
      {
        title: "Real Estate & Regional Distribution",
        location: "Guwahati Metro & Siliguri Corridor",
        desc: "Qualifies residential buyers and automates dealer order status updates across CRM and WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "Can DestiX AI serve clients in Guwahati, Shillong, and Northeast India remotely or on-site?",
        a: "Yes. Headquartered in New Delhi, DestiX AI serves clients across Assam, Meghalaya, and Northeast India end-to-end via remote engineering sessions, live telephony commissioning over Airtel/Tata East trunks, and dedicated WhatsApp support.",
      },
      {
        q: "Do voice agents handle Assamese, Bengali, Hindi, and English inquiries?",
        a: "Yes. Systems can greet callers in neutral English or Hindi and understand regional Assamese and Bengali accents seamlessly while handing complex escalations to your on-ground hospitality or clinic coordinator.",
      },
      {
        q: "How does WhatsApp booking automation work for boutique resorts?",
        a: "Whenever a traveler calls or fills out an ad inquiry, the AI checks availability, qualifies travel dates and room count, sends curated room photos and Google Maps pins on WhatsApp within seconds, and logs the reservation in your CRM.",
      },
    ],
  },

  netherlands: {
    ...CANONICAL_LOCATIONS_REGISTRY.netherlands,
    badge: "NETHERLANDS & BENELUX • AMSTERDAM ZUIDAS • ROTTERDAM • EINDHOVEN",
    subtitle:
      "GDPR-sovereign AI workflow automation, bilingual Dutch (Nederlands) & English voice systems, EU AI Act Art. 50 compliance, and enterprise CRM integration hosted strictly on European Union servers.",
    corridors: [
      {
        name: "Amsterdam Zuidas & Canal Belt",
        focus: "Fintech, SaaS & Legal Advisory",
        desc: "Sovereign AI intake workflows, bilingual NL/EN qualification calls, and automated HubSpot/Salesforce routing under strict Autoriteit Persoonsgegevens compliance.",
      },
      {
        name: "Rotterdam Maritime & Port Logistics",
        focus: "Supply Chain & B2B Trade",
        desc: "Automated carrier dispatch confirmation, freight status voice triage, and custom n8n ERP webhooks reducing manual dispatcher overhead across 24/7 shifts.",
      },
      {
        name: "Eindhoven High Tech Campus & Brainport",
        focus: "DeepTech & Enterprise B2B",
        desc: "Technical outbound lead response (<45s), engineering demo scheduling, and structured internal RAG assistants running on EU Frankfurt/Amsterdam VPC clusters.",
      },
    ],
    capabilities: [
      {
        title: "Dutch & English Bilingual Voice AI",
        subtitle: "+31-20 / +31-10 Local DIDs",
        metric: "435ms P50",
        tag: "EU SOVEREIGN VOICE",
        desc: "Natural Nederlands and English code-switching with automatic EU AI Act Article 50 caller transparency disclosure and sub-500ms conversational pacing.",
      },
      {
        title: "EU-Hosted n8n & CRM Automation",
        subtitle: "Zero US Data Transfer • AVG Compliant",
        metric: "100% EU VPC",
        tag: "WORKFLOW ENGINE",
        desc: "Self-hosted Dockerized n8n pipelines inside AWS eu-central-1 (Frankfurt) or Dutch sovereign cloud infrastructure connecting HubSpot, Pipedrive, and AFAS/Exact.",
      },
      {
        title: "WhatsApp Business & Web Conversion",
        subtitle: "Instant Lead Qualification",
        metric: "< 45s SLA",
        tag: "OMNICHANNEL UI",
        desc: "High-speed Next.js storefronts paired with WhatsApp Cloud API scheduling flows built for Dutch consumer privacy expectations and high mobile conversion.",
      },
      {
        title: "Technical AEO & European AI Search",
        subtitle: "Dutch & English Market Grounding",
        metric: "JSON-LD @graph",
        tag: "AEO / GEO",
        desc: "Structured multi-language Schema.org graphs and llms.txt discovery ensuring European enterprise buyers find your firm inside ChatGPT, Perplexity, and Google AIO.",
      },
    ],
    localSpecs: [
      { label: "Local Dutch DIDs", value: "+31 (20) / +31 (10) / +31 (40)", note: "Amsterdam, Rotterdam & Eindhoven compliant caller IDs" },
      { label: "EU Data Residency", value: "Frankfurt eu-central-1 / NL VPC", note: "Zero US-server PII transit; DPAs & zero-retention inference" },
      { label: "Compliance Stack", value: "AVG/GDPR • EU AI Act Art. 50 • ACM", note: "Built-in Bel-me-niet / consent checks & transparent AI notice" },
      { label: "Wholesale & Sprint Pricing", value: "Pilot €1,500 | €0.038–€0.048/min", note: "Fixed engineering sprints with full Git repository transfer" },
    ],
    verticalFocus: [
      {
        title: "Amsterdam Fintech, Legal & B2B SaaS",
        location: "Zuidas & Herengracht",
        desc: "Automates inbound enterprise demo qualification and client intake screening with strict GDPR Article 22 auditability.",
      },
      {
        title: "Rotterdam Logistics & Maritime Dispatch",
        location: "Waalhaven, Maasvlakte & Europoort",
        desc: "Handles driver arrival confirmation, warehouse slot updates, and carrier check-in calls 24/7 in Dutch and English.",
      },
      {
        title: "Private Healthcare & Aesthetic Clinics",
        location: "Amsterdam, Utrecht & The Hague",
        desc: "Streamlines patient triage and appointment reminders while honoring Autoriteit Persoonsgegevens privacy boundaries.",
      },
    ],
    faqs: [
      {
        q: "How does DestiX AI guarantee GDPR & Autoriteit Persoonsgegevens compliance in the Netherlands?",
        a: "We deploy all automation workflows, vector stores, and telephony orchestrators directly inside your European Union VPC (such as AWS eu-central-1 Frankfurt) with zero third-party training retention, plus EU AI Act Article 50 transparency disclosures.",
      },
      {
        q: "Do DestiX AI voice agents speak fluent Dutch (Nederlands) as well as English?",
        a: "Yes. Agents support natural Dutch speech synthesis and mid-call switching to international English tailored for Amsterdam's multilingual business environment.",
      },
      {
        q: "What are the costs for deploying in the Netherlands?",
        a: "Turnkey pilot sprints start at €1,500, full production automation & voice sprints start at €2,500, and raw wholesale European carrier + inference costs pass through transparently around €0.038–€0.048/minute.",
      },
    ],
  },

  germany: {
    ...CANONICAL_LOCATIONS_REGISTRY.germany,
    badge: "GERMANY DACH CORRIDOR • BERLIN • MUNICH • FRANKFURT",
    subtitle:
      "BDSG-strict & EU-sovereign AI automation workflows, consent-first German & English AI voice systems compliant with UWG § 7 and EU AI Act Art. 50, deployed strictly in Frankfurt eu-central-1 VPCs.",
    corridors: [
      {
        name: "Frankfurt am Main (eu-central-1 Hub)",
        focus: "BFSI, Cloud Sovereignty & Compliance",
        desc: "Dedicated AWS Frankfurt VPC automation architectures with zero third-party retention, full audit trails, and BaFin-conscious workflow segregation.",
      },
      {
        name: "Berlin Mitte & Friedrichshain",
        focus: "B2B SaaS & High-Velocity Tech",
        desc: "Sub-45s inbound demo qualification, n8n HubSpot/Salesforce enrichment, and automated onboarding pipelines for DACH software scaleups.",
      },
      {
        name: "Munich (München) & Stuttgart",
        focus: "Mittelstand Industrial B2B & MedTech",
        desc: "24/7 technical service intake, spare-parts order routing, and SAP/ERP synchronization in formal German (Sie/Du configurable) on +49-89 trunks.",
      },
    ],
    capabilities: [
      {
        title: "Consent-First German AI Voice Systems",
        subtitle: "UWG § 7 Compliant • Inbound & Express Opt-In",
        metric: "435ms P50",
        tag: "GERMAN TELEPHONY",
        desc: "Handles inbound support triage and opt-in customer callbacks in crisp Hochdeutsch and English with mandatory EU AI Act Art. 50 synthetic voice disclosure.",
      },
      {
        title: "Frankfurt eu-central-1 n8n Automation",
        subtitle: "Strict BDSG & GDPR Data Sovereignty",
        metric: "Zero US Transit",
        tag: "SOVEREIGN STACK",
        desc: "Dockerized workflow pipelines inside your German cloud infrastructure uniting telephony, HubSpot, Pipedrive, Personio, and SAP/DATEV APIs.",
      },
      {
        title: "High-Prestige Next.js & B2B Portals",
        subtitle: "Zero Bloat • German Privacy Clean",
        metric: "99+ Core Vitals",
        tag: "DIGITAL SYSTEMS",
        desc: "GDPR-clean web architectures (zero invasive third-party trackers) built on Next.js App Router for DACH SaaS and industrial leaders.",
      },
      {
        title: "Technical AEO & DACH Search Grounding",
        subtitle: "Bilingual DE/EN Knowledge Graphs",
        metric: "JSON-LD @graph",
        tag: "AEO / GEO",
        desc: "Clean Schema.org graphs and machine-readable technical specs built to surface DACH enterprises accurately across Google AI Overviews, ChatGPT, and Perplexity.",
      },
    ],
    localSpecs: [
      { label: "German Carrier DIDs", value: "+49 (30) / +49 (89) / +49 (69)", note: "Berlin, Munich & Frankfurt local geographic numbers" },
      { label: "Sovereign Hosting", value: "AWS eu-central-1 (Frankfurt)", note: "Strict BDSG / GDPR data residency & AVV (DPA) alignment" },
      { label: "Regulatory Architecture", value: "UWG § 7 • BDSG • EU AI Act Art. 50", note: "Consent-first outbound verification + automatic AI transparency announcement" },
      { label: "Published Economics", value: "Pilot €1,500 | Wholesale €0.038–€0.049/min", note: "Full source code IP handover on client infrastructure" },
    ],
    verticalFocus: [
      {
        title: "Munich & Baden-Württemberg Mittelstand B2B",
        location: "München, Stuttgart & Nürnberg",
        desc: "Eliminates missed technical service calls and automates quote-to-CRM qualification in formal Hochdeutsch (Sie register).",
      },
      {
        title: "Berlin B2B SaaS & PropTech Platforms",
        location: "Berlin Mitte & Kreuzberg",
        desc: "Connects inbound web trial requests directly to n8n enrichment, instant opt-in callback, and AE calendar scheduling.",
      },
      {
        title: "German Private Clinics & Dental Groups",
        location: "Hamburg, Frankfurt & Düsseldorf",
        desc: "Answers patient scheduling calls cleanly during peak practice hours with structured Doctolib/calendar coordination.",
      },
    ],
    faqs: [
      {
        q: "How does DestiX AI handle strict German UWG § 7 and BDSG/GDPR laws?",
        a: "We enforce strict consent-first outbound rules (verified explicit Werbeeinwilligung / inbound callback opt-in per UWG § 7), deploy all workloads in Frankfurt eu-central-1 with zero third-party LLM training retention, and include clear EU AI Act Article 50 voice disclosures.",
      },
      {
        q: "Can agents distinguish formal 'Sie' vs informal 'Du' register in German?",
        a: "Yes. Our German conversational prompts enforce formal 'Sie' for legal, financial, B2B Mittelstand, and healthcare clinics—or switch cleanly to 'Du' for consumer D2C and startup brands.",
      },
      {
        q: "Who owns the source code and n8n workflows after deployment?",
        a: "Your organization retains 100% ownership of all workflow definitions, prompt state machines, and repository code hosted directly inside your own German/EU cloud infrastructure.",
      },
    ],
  },
};

export const PUBLISHED_PACKAGES = [
  {
    id: "pilot-sprint",
    name: "Production AI Pilot Sprint",
    inrPrice: "₹25,000",
    usdPrice: "$1,500",
    eurPrice: "€1,500",
    cadence: "One-Time 10-Day Proof-of-Value",
    bestFor: "High-velocity workflow or inbound/outbound AI voice wedge live on your number",
    deliverables: [
      "1 production n8n / CRM automation pipeline OR 1 bilingual voice agent",
      "Local DID / SIP trunk setup (TRAI DLT / STIR-SHAKEN / Ofcom / EU Act ready)",
      "HubSpot, Zoho, LeadSquared, or Google Sheets bi-directional webhook sync",
      "100% credited toward full enterprise VPC rollout with Git & IP handover",
    ],
  },
  {
    id: "automation-retainer",
    name: "Workflow & WhatsApp Growth System",
    inrPrice: "₹25,000 – ₹60,000",
    usdPrice: "$1,800 – $3,800",
    eurPrice: "€1,800 – €3,500",
    cadence: "/ Month",
    bestFor: "Businesses scaling multi-channel CRM automation, n8n ops, and WhatsApp Cloud API",
    deliverables: [
      "Dedicated self-hosted n8n cluster maintenance & ongoing workflow sprints",
      "Official Meta WhatsApp Cloud API integration with 0% message markup",
      "Lead revival campaigns, COD/NDR rescue & SLA alerts",
      "Dedicated engineering SLA & priority Slack/WhatsApp support channel",
    ],
  },
  {
    id: "full-sovereign-stack",
    name: "Enterprise Voice, CRM & Sovereign Web",
    inrPrice: "₹2,50,000+",
    usdPrice: "$5,000+",
    eurPrice: "€5,000+",
    cadence: "Full Enterprise VPC + Wholesale Usage",
    bestFor: "Multi-region enterprises, developers & healthcare groups replacing legacy call centers",
    deliverables: [
      "Sub-500ms autonomous voice agent suite (435ms P50 audited latency)",
      "Custom Next.js / WebGL flagship architecture with enterprise schema & security",
      "Dedicated single-tenant AWS/GCP/EU VPC deployment with zero recurring seat tax",
      "Raw wholesale carrier pass-through (~₹3.50–₹5.50/min IN • ~$0.065/min US)",
    ],
  },
  {
    id: "aeo-geo-sprint",
    name: "Technical AEO, GEO & Search Sprint",
    inrPrice: "₹50,000",
    usdPrice: "$2,500",
    eurPrice: "€2,200",
    cadence: "One-Time Architecture Sprint",
    bestFor: "B2B firms fixing canonical/crawl leaks & capturing ChatGPT, Perplexity & Google AIO citations",
    deliverables: [
      "Full canonical, sitemap.ts, robots.ts & search-intent restructuring",
      "Enterprise JSON-LD @graph engine, /llms.txt & public API discovery endpoints",
      "Geographic hub-and-spoke page architecture (zero doorway spam)",
      "Core Web Vitals tuning & Google Search Console verification",
    ],
  },
];
