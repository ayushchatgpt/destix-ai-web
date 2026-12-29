import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation Agency in Delhi NCR: 2027 Guide | DestiX AI",
  description:
    "How Delhi NCR businesses automate CRM lead sync, self-hosted n8n workflows, GST OCR, WhatsApp Cloud API, and custom AI software without SaaS bloat.",
  keywords: [
    "ai automation agency in delhi",
    "ai automation agency delhi ncr",
    "n8n automation agency delhi",
    "workflow automation delhi gurugram noida",
    "custom ai software delhi",
  ],
  alternates: {
    canonical: "https://ayush.company/blog/ai-automation-agency-delhi-ncr-2027",
  },
  openGraph: {
    title: "AI Automation Agency in Delhi NCR: n8n, CRM & Software Blueprint (2027)",
    description:
      "Process mapping before automation, self-hosted n8n vs Zapier math, CRM sync, GST OCR, and ₹25,000 pilot pricing in Delhi NCR.",
    url: "https://ayush.company/blog/ai-automation-agency-delhi-ncr-2027",
    siteName: "DestiX AI",
    type: "article",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "AI Automation Agency Delhi NCR" }],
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
                "@id": "https://ayush.company/blog/ai-automation-agency-delhi-ncr-2027#article",
                headline: "AI Automation Agency in Delhi NCR: n8n, CRM, Software & ROI Blueprint (2027)",
                author: { "@id": "https://ayush.company/#person" },
                publisher: { "@id": "https://ayush.company/#organization" },
                mainEntityOfPage: "https://ayush.company/blog/ai-automation-agency-delhi-ncr-2027",
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://ayush.company" },
                  { "@type": "ListItem", position: 2, name: "Blog", item: "https://ayush.company/blog" },
                  { "@type": "ListItem", position: 3, name: "AI Automation Agency Delhi NCR", item: "https://ayush.company/blog/ai-automation-agency-delhi-ncr-2027" },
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
