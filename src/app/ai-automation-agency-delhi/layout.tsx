import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation Agency in Delhi NCR | DestiX AI",
  description:
    "Delhi NCR AI automation agency headquartered in Connaught Place. Self-hosted n8n workflows, CRM sync, WhatsApp Cloud API, GST OCR & custom AI software.",
  keywords: [
    "ai automation agency in delhi",
    "ai automation agency delhi ncr",
    "n8n automation agency delhi",
    "workflow automation company delhi",
    "crm automation agency gurugram noida",
    "whatsapp business api automation delhi",
    "destix ai delhi",
  ],
  alternates: {
    canonical: "https://ayush.company/ai-automation-agency-delhi",
  },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "New Delhi",
  },
  openGraph: {
    title: "AI Automation Agency in Delhi NCR | n8n, CRM & AI Software | DestiX AI",
    description:
      "Connaught Place, New Delhi engineering studio building self-hosted n8n workflows, CRM pipelines, WhatsApp Cloud API, and custom AI software in client VPCs.",
    url: "https://ayush.company/ai-automation-agency-delhi",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "AI Automation Agency in Delhi NCR | DestiX AI" }],
  },
};

export default function AiAutomationDelhiLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": "https://ayush.company/ai-automation-agency-delhi#service",
                name: "AI Automation Agency in Delhi NCR | DestiX AI",
                serviceType: "Enterprise AI Workflow, n8n, CRM & WhatsApp Automation",
                url: "https://ayush.company/ai-automation-agency-delhi",
                provider: { "@id": "https://ayush.company/#organization" },
                areaServed: [
                  { "@type": "City", name: "New Delhi" },
                  { "@type": "AdministrativeArea", name: "Delhi NCR" },
                  { "@type": "City", name: "Gurugram" },
                  { "@type": "City", name: "Noida" },
                ],
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/ai-automation-agency-delhi#breadcrumb",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://ayush.company" },
                  { "@type": "ListItem", position: 2, name: "Delhi NCR", item: "https://ayush.company/delhi" },
                  { "@type": "ListItem", position: 3, name: "AI Automation Agency in Delhi NCR", item: "https://ayush.company/ai-automation-agency-delhi" },
                ],
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/ai-automation-agency-delhi#faq",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "What does an AI automation agency in Delhi NCR build first?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Before automating anything, DestiX AI maps the exact lead-to-cash or back-office bottleneck across your Meta/Google Ads, website forms, Zoho/LeadSquared/HubSpot CRM, WhatsApp Cloud API, and accounting sheets—then automates only repeatable steps inside self-hosted n8n and Python workers.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How much does AI automation cost in Delhi NCR?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "DestiX AI offers a 14-day Pilot Sprint at ₹25,000 shipping one production automation workflow inside your cloud VPC, and fixed turnkey automation builds from ₹35,000 to ₹1,50,000+ with zero recurring SaaS seat taxes.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Why self-hosted n8n instead of Zapier or Make?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "At 100k–500k monthly tasks, Zapier and Make bills escalate rapidly while customer PII crosses third-party clouds. Self-hosted n8n in AWS Mumbai (ap-south-1) or Hyderabad runs at flat compute cost with Redis dead-letter queues and 100% client IP ownership.",
                    },
                  },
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
