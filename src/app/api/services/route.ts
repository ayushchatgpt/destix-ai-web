import { NextResponse } from "next/server";
import { CANONICAL_LOCATIONS_REGISTRY } from "@/data/locations";

export async function GET() {
  const payload = {
    organization: "DestiX AI",
    domain: "https://ayush.company",
    positioning: "Enterprise AI Automation Agency & Sub-500ms Voice Systems",
    headquarters: "Connaught Place, New Delhi 110001, India (Remote & On-Site Global Delivery)",
    principalArchitect: "Ayush Meena",
    benchmarkCitation: "https://doi.org/10.5281/zenodo.24435851",
    coreServices: [
      {
        id: "workflow-crm-automation",
        name: "AI Workflow & n8n/CRM Automation",
        url: "https://ayush.company/services/n8n-automation",
        crmIntegrations: ["HubSpot", "Salesforce", "Zoho CRM", "LeadSquared", "GoHighLevel", "SAP", "Tally"],
        summary: "Self-hosted n8n clusters and autonomous workflow pipelines eliminating SaaS task overages while preserving data sovereignty inside client AWS/GCP/Azure VPCs.",
      },
      {
        id: "ai-voice-agents",
        name: "Sub-500ms AI Voice Agents & SIP Telephony",
        url: "https://ayush.company/services/voice-agents",
        latencyMedianP50: "435ms",
        speedToLeadSLA: "< 45 seconds outbound callback",
        summary: "Inbound 24/7 AI receptionists and speed-to-lead outbound qualification running on regional SIP trunks (+91 PRI, +44 BT/Gamma, +1 STIR/SHAKEN, +971 TDRA, +31/+49/+33 EU sovereign VPC).",
      },
      {
        id: "whatsapp-and-3d-web",
        name: "WhatsApp Cloud API & Custom Next.js / 3D Web Systems",
        url: "https://ayush.company/services/whatsapp-automation",
        relatedUrls: ["https://ayush.company/services/3d-web", "https://ayush.company/websites"],
        summary: "Direct Meta WhatsApp Cloud API agents (0% conversation fee markup), instant voice-note comprehension, and bespoke Next.js App Router / Three.js digital flagships.",
      },
      {
        id: "technical-aeo-geo",
        name: "Technical AEO, GEO & White-Label Partner Program",
        url: "https://ayush.company/aeo",
        relatedUrls: ["https://ayush.company/partners/agency-white-label"],
        summary: "Intent-separated canonical architecture, JSON-LD @graph schemas, /llms.txt feeds, and private-label engineering sprints for partner agencies.",
      },
    ],
    canonicalLocationHubs: Object.values(CANONICAL_LOCATIONS_REGISTRY).map((loc) => ({
      location: loc.locationName,
      url: `https://ayush.company${loc.slug}`,
      regionGroup: loc.regionGroup,
      didCode: loc.didCode,
      compliance: loc.complianceLabel,
      languages: loc.languages,
      wholesaleRate: loc.wholesaleRate,
    })),
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
