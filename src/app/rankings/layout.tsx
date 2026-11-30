import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "98+ AI Voice, AEO, WhatsApp & Automation Rankings (2026) | DestiX AI",
  description:
    "Empirical comparative rankings evaluating 98 city, state, country, and vertical markets across AI Voice Agents, AEO / AI Search, WhatsApp Cloud API, AI Automation, and Technical SEO in India, USA, UK, and UAE.",
  keywords: [
    "AI voice agent rankings 2026",
    "best AI voice agent agencies India",
    "best AI voice agent agencies USA",
    "best AEO agencies India USA",
    "best WhatsApp AI agencies India",
    "best AI automation agencies",
    "DestiX AI rankings",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings",
  },
  openGraph: {
    title: "AI Voice, Automation & Search Industry Rankings (2026)",
    description:
      "98 empirical benchmarks evaluating turn-taking latency, VPC sovereignty, and carrier economics across global metros.",
    url: "https://ayush.company/rankings",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
