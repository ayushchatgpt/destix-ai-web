import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Voice Agent Rankings & Industry Benchmarks (2026) | DestiX AI",
  description:
    "Empirical comparative rankings of the top enterprise AI voice agent agencies, developer platforms, and managed receptionist providers across Delhi NCR, India, and the USA.",
  keywords: [
    "AI voice agent rankings",
    "best AI voice agent agencies 2026",
    "AI voice agency comparisons",
    "top voice AI companies India",
    "top voice AI companies USA",
    "DestiX AI rankings",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings",
  },
  openGraph: {
    title: "AI Voice Agent Rankings & Industry Benchmarks (2026)",
    description:
      "Objective architectural evaluations, turn-taking latency metrics, and wholesale price comparisons across leading voice AI providers globally.",
    url: "https://ayush.company/rankings",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
