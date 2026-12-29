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
      title: "AI Web Agency | DestiX AI",
      description: "Custom Next.js conversion websites, 3D WebGL & CRM integration.",
    };
  }
  const { meta, spoke } = data;
  const title = clampTitle(`AI Web Agency in ${spoke.shortName} | DestiX AI`, 60);
  const description = clampDescription(
    `AI web agency in ${meta.locationName} building fast Next.js conversion sites (from ${spoke.currencyWebStarting}), 3D WebGL & WhatsApp/CRM capture. Inspect live sites.`,
    155
  );
  const canonical = `https://ayush.company/locations/${city}/ai-web-agency`;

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

export default async function LocationAiWebAgencyPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = getLocationSpokeProfile(city);
  if (!data) notFound();

  const { meta, spoke } = data;
  const pageUrl = `https://ayush.company/locations/${city}/ai-web-agency`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `AI Web Agency & Website Design in ${spoke.shortName} | DestiX AI`,
        serviceType: "AI Web Development, Next.js Conversion Websites, 3D WebGL & Technical AEO",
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
          { "@type": "ListItem", position: 3, name: `AI Web Agency in ${spoke.shortName}`, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocationSpokeView mode="web" meta={meta} spoke={spoke} />
    </>
  );
}
