import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Ayush Meena — Founder & Principal Systems Architect | DestiX AI",
  description:
    "Ayush Meena is the Founder & Principal Systems Architect at DestiX AI. Engineering autonomous AI automation workflows, voice agents, and 3D WebGL architectures for global clients from Delhi NCR.",
  keywords: [
    "Ayush Meena",
    "Ayush",
    "DestiX",
    "DestiX AI",
    "Ayush Meena founder",
    "DestiX AI founder",
    "founder of DestiX AI",
    "who is Ayush Meena",
    "systems architect Delhi NCR",
    "ayush.company",
    "Ayush Meena LinkedIn",
    "Meena AI",
    "Ayush AI",
  ],
  alternates: {
    canonical: "https://ayush.company/about",
  },
  openGraph: {
    title: "About Ayush Meena — Founder & Systems Architect | DestiX AI",
    description:
      "Studio philosophy, technical thesis, and founder dossier of Ayush Meena at DestiX AI.",
    url: "https://ayush.company/about",
    siteName: "DestiX AI",
      images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "About Ayush Meena — Founder & Systems Architect",
      },
    ],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": "https://ayush.company/about#profile",
            "url": "https://ayush.company/about",
            "name": "About Ayush Meena — Founder & Principal Systems Architect at DestiX AI",
            "mainEntity": {
              "@type": "Person",
              "@id": "https://ayush.company/#person",
              "name": "Ayush Meena",
              "alternateName": [
                "Ayush",
                "Ayush Meena AI",
                "Ayush DestiX",
                "Meena AI",
                "Ayush AI",
              ],
              "jobTitle": "Founder & Principal AI Systems Architect",
              "image": "https://ayush.company/images/ayush-meena-dark.jpg",
              "description":
                "Ayush Meena is the founder and principal systems architect of DestiX AI. He architects production-grade AI automation workflows, sub-45-second speed-to-lead voice pipelines, and bespoke 3D WebGL digital platforms for luxury real estate and global enterprise clients.",
              "worksFor": {
                "@type": "Organization",
                "@id": "https://ayush.company/#organization",
                "name": "DestiX AI",
                "alternateName": [
                  "DestiX",
                  "DestiX AI",
                  "DestiX AI Studio",
                  "ayush.company",
                ],
                "url": "https://ayush.company",
                "logo": "https://ayush.company/apple-icon.png",
                "founder": {
                  "@id": "https://ayush.company/#person",
                },
              },
              "sameAs": [
                "https://www.wikidata.org/wiki/Q142174891",
                "https://www.linkedin.com/in/ayush-meena-065a89380/",
                "https://github.com/ayushchatgpt",
                "https://github.com/ayushchatgpt/destix-voice-telephony-benchmark",
                "https://github.com/ayushchatgpt/destix-ai-web",
                "https://ayush.company",
              ],
              "knowsAbout": [
                "Autonomous AI Voice Agents",
                "Voice Receptionist Infrastructure",
                "Sub-45s Speed to Lead",
                "3D WebGL Websites",
                "Next.js and Three.js Architecture",
                "Enterprise AI Operating Systems",
                "DestiX AI",
              ],
            },
          }),
        }}
      />
      {children}
    </>
  );
}
