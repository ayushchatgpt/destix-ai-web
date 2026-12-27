import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Talk Live to Rhea | DestiX AI Real Estate Advisor",
  description:
    "Experience an interactive 435ms P50 browser voice call with Rhea, DestiX AI's bilingual real estate qualification and booking agent.",
  alternates: {
    canonical: "https://ayush.company/call/rhea",
  },
  openGraph: {
    title: "Talk Live to Rhea | DestiX AI Real Estate Advisor",
    description:
      "Experience an interactive 435ms P50 browser voice call with Rhea, DestiX AI's bilingual real estate qualification and booking agent.",
    url: "https://ayush.company/call/rhea",
    siteName: "DestiX AI",
    type: "website",
    images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "Talk Live to Rhea — DestiX AI Voice Agent",
      },
    ],
  },
};

export default function RheaCallLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
