import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Micro-Local AI Voice Agent Deployment Areas | DestiX AI",
  description:
    "Explore hyper-local AI voice agent infrastructure nodes across Delhi NCR (Connaught Place, Cyber City Gurgaon, Golf Course Road, Sector 62 Noida, Aerocity, Greater Kailash) and global metropolitan financial corridors.",
  keywords: [
    "AI voice agent areas",
    "Delhi NCR AI voice agent areas",
    "Connaught Place AI voice agent",
    "Gurgaon Cyber City AI calling",
    "Golf Course Road luxury real estate AI",
    "Noida AI voice receptionist",
  ],
  alternates: {
    canonical: "https://ayush.company/areas",
  },
  openGraph: {
    title: "Micro-Local AI Voice Agent Deployment Areas | DestiX AI",
    description:
      "Sub-500ms voice telephony nodes deployed directly across India's premier commercial corridors and luxury real estate micro-markets.",
    url: "https://ayush.company/areas",
    siteName: "DestiX AI",
    locale: "en_IN",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
