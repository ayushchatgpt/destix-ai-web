import type { Metadata } from "next";
import JsonLdGraph from "@/components/seo/JsonLdGraph";
import { FULL_REGIONAL_HUB_PROFILES } from "@/data/locations";
import { clampDescription, clampTitle } from "@/lib/seo-meta";

const profile = FULL_REGIONAL_HUB_PROFILES.gujarat;
const metaTitle = clampTitle(profile.title, 60);
const metaDescription = clampDescription(profile.directSummary, 155);

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: `https://ayush.company${profile.slug}` },
  keywords: [
    "AI Automation Services in Gujarat",
    "AI Voice Services in Ahmedabad",
    "AI Voice Agent GIFT City",
    "Gujarati AI Voice Agent",
    "n8n Automation Gujarat",
    "AI Voice Services in Surat",
    "DestiX AI Gujarat",
  ],
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: `https://ayush.company${profile.slug}`,
    siteName: "DestiX AI",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI Gujarat" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLdGraph
        pageUrl={`https://ayush.company${profile.slug}`}
        pageTitle={profile.title}
        serviceName="AI Automation & Voice Agent Agency in Gujarat"
        serviceDescription={profile.directSummary}
        areaServed={[
          { type: "AdministrativeArea", name: "Gujarat" },
          { type: "City", name: "Ahmedabad" },
          { type: "City", name: "Gandhinagar" },
          { type: "City", name: "Surat" },
          { type: "City", name: "Vadodara" },
        ]}
        availableLanguages={["English", "Hindi", "Gujarati"]}
        priceRange={`${profile.wholesaleRate} wholesale | ${profile.turnkeyRange}`}
        breadcrumbs={[
          { name: "Home", url: "https://ayush.company" },
          { name: "Locations", url: "https://ayush.company/locations" },
          { name: "Gujarat", url: `https://ayush.company${profile.slug}` },
        ]}
        faqs={profile.faqs}
      />
      {children}
    </>
  );
}
