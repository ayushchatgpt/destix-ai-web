import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Website Development & 3D Web Design | DestiX AI",
  description:
    "Next.js AI website development, 3D WebGL flagships, WhatsApp Cloud API capture & technical AEO. Inspect live client builds from ₹50,000 / $1,000.",
  keywords: [
    "ai web agency",
    "ai web agency delhi",
    "website development company india",
    "nextjs website development",
    "3D website agency",
    "Three.js developer",
    "real estate agency website",
    "high converting website design",
    "DestiX AI",
    "Ayush Meena",
  ],
  alternates: {
    canonical: "https://ayush.company/websites",
  },
  openGraph: {
    title: "AI Website Development, Next.js & 3D Web Architecture | DestiX AI",
    description:
      "Fast static-first Next.js conversion websites and Three.js 3D experiences with built-in CRM, WhatsApp Cloud API, and AEO schema.",
    url: "https://ayush.company/websites",
    siteName: "DestiX AI",
      images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "3D Websites & WebGL Digital Architecture",
      },
    ],
  },
};

export default function WebsitesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
