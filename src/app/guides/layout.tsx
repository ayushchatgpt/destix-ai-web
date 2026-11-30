import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "85 Engineering Guides: Voice AI, WhatsApp API, n8n, SEO & AEO | DestiX AI",
  description:
    "85 authoritative technical specifications on sub-500ms voice AI latency, wholesale carrier pricing, TRAI DLT & US TCPA compliance, WhatsApp Cloud API, self-hosted n8n automation, and Princeton/IIT Delhi AEO frameworks.",
  alternates: {
    canonical: "https://ayush.company/guides",
  },
  openGraph: {
    title: "85 Engineering Guides: Voice AI, WhatsApp, Automation, SEO & AEO | DestiX AI",
    description:
      "Complete open systems library on autonomous telephony, wholesale carrier economics, WhatsApp APIs, workflow automation, and Generative Engine Optimization.",
    url: "https://ayush.company/guides",
    siteName: "DestiX AI",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
