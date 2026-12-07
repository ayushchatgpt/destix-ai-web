import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transparent Scoping & Published Packages | DestiX AI",
  description:
    "Published sprint & retainer packages across India, US, and Europe: Pilot Sprint (₹25,000 / $1,500), Workflow & WhatsApp Retainer (₹15k–₹40k/mo), Sovereign Voice + CRM + 3D Stack (₹35k–₹1.5L / $3,000–$8,500), and Technical AEO Sprint (₹50k / $2,500). Zero seat taxes.",
  keywords: [
    "DestiX AI pricing",
    "AI automation agency pricing India",
    "n8n automation sprint cost",
    "AI voice agent cost India US Europe",
    "AEO GEO technical SEO sprint cost",
    "conversational AI telephony wholesale cost",
  ],
  alternates: {
    canonical: "https://ayush.company/pricing",
  },
  openGraph: {
    title: "Transparent Scoping & Published Packages | DestiX AI",
    description:
      "Published pricing across INR, USD, and EUR plus 120,000-minute annual wholesale TCO matrix and 100% client IP ownership.",
    url: "https://ayush.company/pricing",
    siteName: "DestiX AI",
    type: "website",
    locale: "en_IN",
      images: [
      {
        url: "https://ayush.company/og-pricing.png",
        width: 1200,
        height: 630,
        alt: "Transparent Scoping & Unit Economics",
      },
    ],
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://ayush.company",
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Transparent Pricing",
                    "item": "https://ayush.company/pricing",
                  },
                ],
              },
              {
                "@type": "PriceSpecification",
                "price": "25000",
                "priceCurrency": "INR",
                "description": "Published pilot sprints starting at ₹25,000 INR ($1,500 USD / €1,500 EUR) with pass-through carrier telephony from ₹3.50 to ₹5.50 per minute.",
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
