import type { Metadata } from "next";
import { buildBenchmarkResearchGraph } from "@/lib/schema";

export const metadata: Metadata = {
  title: "AI Telephony Latency Benchmark Study (2026) | DestiX AI",
  description:
    "Vendor latency benchmark (v2.0.0) across 14 conversational AI stacks in India, UK, UAE & USA: 435ms P50 baseline, P90/P95/P99 intervals & open probe method.",
  keywords: [
    "2026 enterprise ai telephony benchmark",
    "ai voice agent latency benchmark",
    "voice ai turnaround latency",
    "enterprise conversational ai benchmark",
    "sub 500ms voice parity study",
    "destix ai research"
  ],
  alternates: {
    canonical: "https://ayush.company/research/2026-enterprise-ai-telephony-benchmark",
  },
  openGraph: {
    title: "AI Telephony Latency Benchmark Study (2026) | DestiX AI",
    description:
      "Vendor latency benchmark (v2.0.0) across 14 voice AI stacks: 435ms P50 baseline, P90/P95/P99 intervals, 95% confidence bounds & open-source probe harness.",
    url: "https://ayush.company/research/2026-enterprise-ai-telephony-benchmark",
    siteName: "DestiX AI Research",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://ayush.company/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "2026 Enterprise AI Telephony Benchmark",
      },
    ],
  },
};

export default function BenchmarkResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBenchmarkResearchGraph()),
        }}
      />
      {children}
    </>
  );
}
