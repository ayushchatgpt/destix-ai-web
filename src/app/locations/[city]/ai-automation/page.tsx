import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationSpokeView from "@/components/locations/LocationSpokeView";
import {
  getAllDynamicLocationSpokeCities,
  getLocationSpokeProfile,
} from "@/data/locationSpokes";
import { clampDescription, clampTitle } from "@/lib/seo-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDynamicLocationSpokeCities().map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const data = getLocationSpokeProfile(city);
  if (!data) {
    return {
      title: "AI Automation Agency | DestiX AI",
      description: "Enterprise AI workflow automation, n8n, CRM sync & custom AI software.",
    };
  }
  const { meta, spoke } = data;
  const title = clampTitle(`AI Automation Agency in ${spoke.shortName} | DestiX AI`, 60);
  const description = clampDescription(
    `Enterprise AI automation agency in ${meta.locationName}. Self-hosted n8n workflows, CRM sync, WhatsApp Cloud API (${spoke.currencyPilotPrice} pilot) & custom software.`,
    155
  );
  const canonical = `https://ayush.company/locations/${city}/ai-automation`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "DestiX AI",
      type: "website",
      images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function LocationAiAutomationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = getLocationSpokeProfile(city);
  if (!data) notFound();

  const { meta, spoke } = data;
  const pageUrl = `https://ayush.company/locations/${city}/ai-automation`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `AI Automation Agency in ${spoke.shortName} | DestiX AI`,
        serviceType: "Enterprise AI Workflow Automation, n8n Clusters, CRM Sync & Custom AI Software",
        url: pageUrl,
        provider: { "@id": "https://ayush.company/#organization" },
        areaServed: [{ "@type": "Place", name: meta.locationName }],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ayush.company" },
          { "@type": "ListItem", position: 2, name: meta.locationName, item: `https://ayush.company${meta.slug}` },
          { "@type": "ListItem", position: 3, name: `AI Automation Agency in ${spoke.shortName}`, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocationSpokeView mode="automation" meta={meta} spoke={spoke} />
    </>
  );
}
