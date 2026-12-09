import type { Metadata } from "next";
import JsonLdGraph from "@/components/seo/JsonLdGraph";
import { FULL_REGIONAL_HUB_PROFILES } from "@/data/locations";

const profile = FULL_REGIONAL_HUB_PROFILES["northeast-india"];

export const metadata: Metadata = {
  title: profile.title,
  description: profile.directSummary,
  alternates: { canonical: `https://ayush.company${profile.slug}` },
  keywords: [
    "AI Automation Services in Northeast India",
    "AI Voice Services in Guwahati",
    "AI Voice Agent Assam Shillong",
    "Hospitality AI Voice Receptionist Guwahati",
    "n8n Automation Guwahati",
    "DestiX AI Northeast India",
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
        serviceName="AI Automation & Voice Agent Agency in Northeast India"
        serviceDescription={profile.directSummary}
        areaServed={[
          { type: "AdministrativeArea", name: "Northeast India" },
          { type: "City", name: "Guwahati" },
          { type: "City", name: "Shillong" },
          { type: "AdministrativeArea", name: "Assam" },
          { type: "AdministrativeArea", name: "Meghalaya" },
        ]}
        availableLanguages={["English", "Hindi", "Assamese", "Bengali"]}
        priceRange={`${profile.wholesaleRate} wholesale | ${profile.turnkeyRange}`}
        breadcrumbs={[
          { name: "Home", url: "https://ayush.company" },
          { name: "Locations", url: "https://ayush.company/locations" },
          { name: "Northeast India", url: `https://ayush.company${profile.slug}` },
        ]}
        faqs={profile.faqs}
      />
      {children}
    </>
  );
}
