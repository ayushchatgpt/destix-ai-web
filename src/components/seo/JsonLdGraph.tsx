import React from "react";

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface AreaServedEntry {
  type: "Country" | "City" | "AdministrativeArea" | "Continent";
  name: string;
}

interface JsonLdGraphProps {
  pageUrl: string;
  pageTitle: string;
  serviceName: string;
  serviceDescription: string;
  areaServed: AreaServedEntry[];
  availableLanguages?: string[];
  priceRange?: string;
  breadcrumbs: BreadcrumbEntry[];
  faqs?: FaqEntry[];
  includeDataset?: boolean;
  includeOrganizationRoot?: boolean;
}

export const DESTIX_SAME_AS = [
  "https://www.linkedin.com/company/destix-ai/",
  "https://www.linkedin.com/in/ayush-meena-065a89380/",
  "https://github.com/ayushchatgpt/destix-voice-telephony-benchmark",
  "https://github.com/ayushchatgpt/destix-ai-web",
  "https://doi.org/10.5281/zenodo.25707755",
  "https://dev.to/ayushchatgpt",
  "https://clutch.co/profile/destix-ai",
  "https://www.wikidata.org/wiki/Q142174891",
];

export const DESTIX_GLOBAL_AREA_SERVED: AreaServedEntry[] = [
  { type: "Country", name: "India" },
  { type: "City", name: "New Delhi" },
  { type: "AdministrativeArea", name: "Delhi NCR" },
  { type: "City", name: "Mumbai" },
  { type: "City", name: "Bengaluru" },
  { type: "City", name: "Gurugram" },
  { type: "City", name: "Noida" },
  { type: "City", name: "Pune" },
  { type: "City", name: "Hyderabad" },
  { type: "City", name: "Chennai" },
  { type: "AdministrativeArea", name: "Gujarat" },
  { type: "AdministrativeArea", name: "Northeast India" },
  { type: "Country", name: "United Kingdom" },
  { type: "City", name: "London" },
  { type: "Country", name: "United States" },
  { type: "AdministrativeArea", name: "Texas" },
  { type: "City", name: "Miami" },
  { type: "City", name: "New York" },
  { type: "Country", name: "United Arab Emirates" },
  { type: "City", name: "Dubai" },
  { type: "Country", name: "France" },
  { type: "City", name: "Paris" },
  { type: "Country", name: "Netherlands" },
  { type: "City", name: "Amsterdam" },
  { type: "Country", name: "Germany" },
  { type: "City", name: "Berlin" },
  { type: "City", name: "Munich" },
];

export function buildOrganizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": "https://ayush.company/#organization",
    name: "DestiX AI",
    legalName: "DestiX AI",
    url: "https://ayush.company",
    foundingDate: "2024-04-01",
    description:
      "DestiX AI is an enterprise AI automation and sub-500ms voice systems engineering agency headquartered in New Delhi, India, delivering n8n/CRM workflows, autonomous telephony, WhatsApp automation, custom Next.js/WebGL architecture, and technical AEO/GEO globally.",
    logo: {
      "@type": "ImageObject",
      url: "https://ayush.company/apple-icon.png",
      caption: "DestiX AI",
    },
    founder: {
      "@type": "Person",
      "@id": "https://ayush.company/#person",
      name: "Ayush Meena",
      jobTitle: "Founder & Principal AI Systems Architect",
      url: "https://ayush.company/about",
      sameAs: [
        "https://www.linkedin.com/in/ayush-meena-065a89380/",
        "https://github.com/ayushchatgpt",
        "https://doi.org/10.5281/zenodo.25707755",
        "https://dev.to/ayushchatgpt",
        "https://www.wikidata.org/wiki/Q142174891",
      ],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Connaught Place",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110001",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "destix@ayush.company",
        telephone: "+918319699748",
        contactType: "sales",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        email: "destix@ayush.company",
        telephone: "+918319699748",
        contactType: "technical support",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    areaServed: DESTIX_GLOBAL_AREA_SERVED.map((a) => ({
      "@type": a.type,
      name: a.name,
    })),
    sameAs: DESTIX_SAME_AS,
  };
}

export function buildDatasetNode() {
  return {
    "@type": "Dataset",
    "@id": "https://ayush.company/#zenododataset",
    name: "DestiX AI Voice Telephony Latency Benchmark & Live Probe Dataset (v2.0.0)",
    description:
      "Vendor-authored voice telephony latency benchmark, open-source perf_counter_ns() probe harness (live_probe_harness.py), controlled transport ablation, and P50/P90/P95/P99 telemetry schemas under CC BY 4.0.",
    url: "https://ayush.company/research/2026-enterprise-ai-telephony-benchmark",
    sameAs: [
      "https://doi.org/10.5281/zenodo.25707755",
      "https://doi.org/10.5281/zenodo.24435850",
      "https://github.com/ayushchatgpt/destix-voice-telephony-benchmark",
    ],
    creator: { "@id": "https://ayush.company/#person" },
    publisher: { "@id": "https://ayush.company/#organization" },
    license: "https://creativecommons.org/licenses/by/4.0/",
    measurementTechnique: "Single-clock monotonic aRTT instrumentation (t_first_audio_rx - t_eos), P50/P90/P95/P99 + 95% bootstrap CIs",
  };
}

export function JsonLdGraph({
  pageUrl,
  pageTitle,
  serviceName,
  serviceDescription,
  areaServed,
  availableLanguages = ["English", "Hindi"],
  priceRange = "₹3.50–₹5.50/min wholesale | Turnkey sprints from ₹25,000",
  breadcrumbs,
  faqs,
  includeDataset = true,
  includeOrganizationRoot = false,
}: JsonLdGraphProps) {
  const graph: Record<string, unknown>[] = [];

  if (includeOrganizationRoot) {
    graph.push(buildOrganizationNode());
  }

  graph.push({
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: serviceName,
    serviceType: "Enterprise AI Automation, Sub-500ms Voice Agents, WhatsApp Cloud API & Technical AEO",
    url: pageUrl,
    description: serviceDescription,
    provider: { "@id": "https://ayush.company/#organization" },
    areaServed: areaServed.map((a) => ({ "@type": a.type, name: a.name })),
    availableLanguage: availableLanguages,
    offers: {
      "@type": "Offer",
      priceCurrency: pageUrl.includes("/uk") || pageUrl.includes("/london")
        ? "GBP"
        : pageUrl.includes("/paris") ||
          pageUrl.includes("/france") ||
          pageUrl.includes("/fr/") ||
          pageUrl.includes("/europe") ||
          pageUrl.includes("/netherlands") ||
          pageUrl.includes("/germany")
        ? "EUR"
        : pageUrl.includes("/dubai")
        ? "AED"
        : pageUrl.includes("/us") ||
          pageUrl.includes("/texas") ||
          pageUrl.includes("/miami") ||
          pageUrl.includes("/new-york") ||
          pageUrl.includes("/los-angeles")
        ? "USD"
        : "INR",
      description: priceRange,
    },
  });

  graph.push({
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageTitle,
    isPartOf: { "@id": "https://ayush.company/#website" },
    about: { "@id": `${pageUrl}#service` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".aeo-direct-answer"],
    },
  });

  graph.push({
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: b.name,
      item: b.url,
    })),
  });

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    });
  }

  if (includeDataset) {
    graph.push(buildDatasetNode());
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  );
}

export default JsonLdGraph;
