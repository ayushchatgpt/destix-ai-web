import type { Metadata } from "next";
import JsonLdGraph from "@/components/seo/JsonLdGraph";
import { FULL_REGIONAL_HUB_PROFILES } from "@/data/locations";
import { clampDescription, clampTitle } from "@/lib/seo-meta";

const profile = FULL_REGIONAL_HUB_PROFILES.germany;
const metaTitle = clampTitle(profile.title, 60);
const metaDescription = clampDescription(profile.directSummary, 155);

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: `https://ayush.company${profile.slug}` },
  keywords: [
    "AI Automation Agency Germany",
    "AI Voice Services Berlin Munich Frankfurt",
    "German AI Voice Agent UWG BDSG",
    "GDPR AI Automation Germany",
    "n8n Frankfurt eu-central-1",
    "DestiX AI Germany",
  ],
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: `https://ayush.company${profile.slug}`,
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI Germany" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLdGraph
        pageUrl={`https://ayush.company${profile.slug}`}
        pageTitle={profile.title}
        serviceName="AI Automation & Voice Agent Agency in Germany"
        serviceDescription={profile.directSummary}
        areaServed={[
          { type: "Country", name: "Germany" },
          { type: "City", name: "Berlin" },
          { type: "City", name: "Munich" },
          { type: "City", name: "Frankfurt" },
        ]}
        availableLanguages={["German", "English"]}
        priceRange={`${profile.wholesaleRate} wholesale | ${profile.turnkeyRange}`}
        breadcrumbs={[
          { name: "Home", url: "https://ayush.company" },
          { name: "Locations", url: "https://ayush.company/locations" },
          { name: "Germany", url: `https://ayush.company${profile.slug}` },
        ]}
        faqs={profile.faqs}
      />
      {children}
    </>
  );
}
