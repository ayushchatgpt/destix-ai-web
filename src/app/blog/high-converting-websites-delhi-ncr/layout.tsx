import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "High-Converting AI Websites in Delhi NCR (2027) | DestiX AI",
  description:
    "How Delhi NCR businesses turn slow websites into conversion engines: Core Web Vitals, Next.js SSR, WhatsApp Cloud API, CRM webhooks & a 15-minute audit.",
  keywords: [
    "high converting websites delhi",
    "ai web agency delhi",
    "website design company delhi ncr",
    "nextjs web development delhi",
    "core web vitals agency india",
    "destix ai websites",
  ],
  alternates: {
    canonical: "https://ayush.company/blog/high-converting-websites-delhi-ncr",
  },
  openGraph: {
    title: "High-Converting AI Websites in Delhi NCR: What Actually Works | DestiX AI",
    description:
      "One job per page, inspectable live sites, sub-1.2s mobile load, WhatsApp & CRM tracking, and 15-minute audit checks for Delhi NCR founders.",
    url: "https://ayush.company/blog/high-converting-websites-delhi-ncr",
    siteName: "DestiX AI",
    type: "article",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "High-Converting Websites Delhi NCR" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                "@id": "https://ayush.company/blog/high-converting-websites-delhi-ncr#article",
                headline: "High-Converting AI Websites in Delhi NCR: Speed, Conversion & 15-Min Audit",
                author: { "@id": "https://ayush.company/#person" },
                publisher: { "@id": "https://ayush.company/#organization" },
                mainEntityOfPage: "https://ayush.company/blog/high-converting-websites-delhi-ncr",
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://ayush.company" },
                  { "@type": "ListItem", position: 2, name: "Blog", item: "https://ayush.company/blog" },
                  { "@type": "ListItem", position: 3, name: "High-Converting Websites Delhi NCR", item: "https://ayush.company/blog/high-converting-websites-delhi-ncr" },
                ],
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
