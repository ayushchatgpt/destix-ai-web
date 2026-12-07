import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AmbientAtmosphere } from "@/components/AmbientAtmosphere";
import { InteractiveConcierge } from "@/components/InteractiveConcierge";
import { AttributionProvider } from "@/lib/attribution";
import { FilteredAnalytics } from "@/components/FilteredAnalytics";
import { buildOrganizationNode, buildDatasetNode } from "@/components/seo/JsonLdGraph";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F4EE",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "DestiX AI | Enterprise AI Automation Agency & Sub-500ms Voice Systems",
  description:
    "DestiX AI builds self-hosted n8n & CRM workflows, sub-500ms AI voice agents, zero-markup WhatsApp Cloud API systems, Next.js/3D conversion websites, and technical AEO/GEO across India, UK, US, UAE, Netherlands, Germany & France.",
  keywords: [
    "enterprise ai automation agency",
    "ai voice services",
    "sub 500ms ai voice agents",
    "n8n crm workflow automation",
    "whatsapp cloud api ai",
    "technical aeo geo agency",
    "custom nextjs 3d web development",
    "ai voice services delhi ncr",
    "ai automation agency india",
    "DestiX AI",
    "Ayush Meena",
    "ayush.company",
  ],
  authors: [{ name: "Ayush Meena", url: "https://ayush.company/about" }],
  creator: "DestiX AI",
  publisher: "DestiX AI",
  metadataBase: new URL("https://ayush.company"),
  alternates: {
    canonical: "https://ayush.company",
  },
  openGraph: {
    title: "DestiX AI | Enterprise AI Automation Agency & Sub-500ms Voice Systems",
    description:
      "Self-hosted n8n & CRM automations, 435ms P50 voice agents, zero-markup WhatsApp Cloud APIs, bespoke Next.js platforms, and technical AEO engineering.",
    url: "https://ayush.company",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "DestiX AI — Enterprise AI Automation Agency & Sub-500ms Voice Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DestiX AI | Enterprise AI Automation Agency & Sub-500ms Voice Systems",
    description:
      "Autonomous n8n/CRM workflows, 435ms voice telephony, WhatsApp Cloud APIs, bespoke Next.js sites, and technical AEO built inside client VPCs.",
    images: ["https://ayush.company/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootGraph = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "WebSite",
        "@id": "https://ayush.company/#website",
        url: "https://ayush.company",
        name: "DestiX AI",
        description:
          "Enterprise AI automation workflows, sub-500ms voice agents, WhatsApp Cloud API systems, bespoke Next.js architecture & technical AEO.",
        publisher: { "@id": "https://ayush.company/#organization" },
      },
      buildDatasetNode(),
      {
        "@type": "ItemList",
        "@id": "https://ayush.company/#sitelinks",
        name: "DestiX AI Navigation",
        itemListElement: [
          { "@type": "SiteNavigationElement", position: 1, name: "AI Automation OS", url: "https://ayush.company/operating-system" },
          { "@type": "SiteNavigationElement", position: 2, name: "AI Voice Agents", url: "https://ayush.company/voice-agents" },
          { "@type": "SiteNavigationElement", position: 3, name: "Websites & 3D", url: "https://ayush.company/websites" },
          { "@type": "SiteNavigationElement", position: 4, name: "Regional Hubs", url: "https://ayush.company/locations" },
          { "@type": "SiteNavigationElement", position: 5, name: "Published Pricing", url: "https://ayush.company/pricing" },
          { "@type": "SiteNavigationElement", position: 6, name: "Case Studies", url: "https://ayush.company/case-studies" },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} bg-[#F6F4EE] text-[#181614] scroll-smooth antialiased`}
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="https://ayush.company/sitemap.xml" />
        <link rel="alternate" type="text/plain" href="https://ayush.company/llms.txt" title="LLM Knowledge Base" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootGraph) }}
        />
      </head>
      <body className="min-h-screen bg-[#F6F4EE] text-[#181614] font-sans selection:bg-[#B88746]/20 selection:text-[#181614]">
        <AttributionProvider>
          <AmbientAtmosphere />
          <CustomCursor />
          <SmoothScroll />
          <ScrollReveal />
          {children}
          <InteractiveConcierge />
          <FilteredAnalytics />
        </AttributionProvider>
      </body>
    </html>
  );
}
