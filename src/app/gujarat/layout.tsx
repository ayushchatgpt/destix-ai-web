import type { Metadata } from "next";
import JsonLdGraph from "@/components/seo/JsonLdGraph";
import { FULL_REGIONAL_HUB_PROFILES } from "@/data/locations";

const profile = FULL_REGIONAL_HUB_PROFILES.gujarat;

export const metadata: Metadata = {
  title: profile.title,
  description: profile.directSummary,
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
    title: profile.title,
    description: profile.directSummary,
    url: `https://ayush.company${profile.slug}`,
    siteName: "DestiX AI",
    locale: "en_IN",
    type: "website",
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
