import type { Metadata } from "next";
import JsonLdGraph from "@/components/seo/JsonLdGraph";
import { FULL_REGIONAL_HUB_PROFILES } from "@/data/locations";

const profile = FULL_REGIONAL_HUB_PROFILES.netherlands;

export const metadata: Metadata = {
  title: profile.title,
  description: profile.directSummary,
  alternates: { canonical: `https://ayush.company${profile.slug}` },
  keywords: [
    "AI Automation Agency Netherlands",
    "AI Voice Services Amsterdam Rotterdam",
    "Dutch AI Voice Agent",
    "GDPR AI Automation Amsterdam",
    "n8n Automation Netherlands",
    "DestiX AI Netherlands",
  ],
  openGraph: {
    title: profile.title,
    description: profile.directSummary,
    url: `https://ayush.company${profile.slug}`,
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLdGraph
        pageUrl={`https://ayush.company${profile.slug}`}
        pageTitle={profile.title}
        serviceName="AI Automation & Voice Agent Agency in the Netherlands"
        serviceDescription={profile.directSummary}
        areaServed={[
          { type: "Country", name: "Netherlands" },
          { type: "City", name: "Amsterdam" },
          { type: "City", name: "Rotterdam" },
          { type: "City", name: "Eindhoven" },
        ]}
        availableLanguages={["Dutch", "English"]}
        priceRange={`${profile.wholesaleRate} wholesale | ${profile.turnkeyRange}`}
        breadcrumbs={[
          { name: "Home", url: "https://ayush.company" },
          { name: "Locations", url: "https://ayush.company/locations" },
          { name: "Netherlands", url: `https://ayush.company${profile.slug}` },
        ]}
        faqs={profile.faqs}
      />
      {children}
    </>
  );
}
