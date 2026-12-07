import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live AI Voice Demo Studio (Test Sub-500ms Agents) | DestiX AI",
  description:
    "Test DestiX AI's live conversational voice agents directly in your browser across Real Estate, Clinics, D2C E-Commerce, and Enterprise Receptionist workflows with sub-500ms latency.",
  alternates: {
    canonical: "https://ayush.company/studio",
  },
  openGraph: {
    title: "Live AI Voice Demo Studio (Test Sub-500ms Agents) | DestiX AI",
    description:
      "Speak directly with DestiX AI's live browser voice agents in English, Hindi, Hinglish, and regional dialects.",
    url: "https://ayush.company/studio",
    siteName: "DestiX AI",
    type: "website",
  },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
