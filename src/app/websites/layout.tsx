import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D WebGL & Next.js Digital Architecture | DestiX AI",
  description:
    "Bespoke 60 FPS Next.js websites and Three.js WebGL spatial experiences engineered by Ayush Meena at DestiX AI for high-ticket real estate and B2B.",
  keywords: [
    "3D website",
    "3D websites",
    "3D website agency",
    "3D web development",
    "Three.js agency",
    "WebGL developer",
    "real estate agency website",
    "luxury real estate web design",
    "DestiX AI",
    "Ayush Meena",
    "Ayush",
    "creative technologist",
  ],
  alternates: {
    canonical: "https://ayush.company/websites",
  },
  openGraph: {
    title: "3D Websites & WebGL Digital Architecture | DestiX AI — Ayush Meena",
    description:
      "Bespoke 3D spatial web architectures engineered to command high-ticket client authority and eliminate price resistance.",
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
