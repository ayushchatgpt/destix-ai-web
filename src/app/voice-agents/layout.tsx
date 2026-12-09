import type { Metadata } from "next";
import JsonLdGraph, { DESTIX_GLOBAL_AREA_SERVED } from "@/components/seo/JsonLdGraph";

export const metadata: Metadata = {
  title: "AI Voice Agents | Sub-500ms Autonomous Telephony | DestiX AI",
  description:
    "Deploy enterprise AI voice agents with audited 435ms P50 latency, direct WebRTC & SIP/PRI telephony across India, UK, US, UAE & EU, multilingual code-switching, and 14-field CRM extraction. Test live in /studio or call Rhea.",
  keywords: [
    "ai voice agents",
    "ai voice agent agency",
    "sub 500ms ai voice agents",
    "webrtc sip voice telephony",
    "multilingual ai voice agent india",
    "structured crm extraction voice ai",
    "DestiX AI voice agents",
    "ayush.company voice agents",
  ],
  alternates: {
    canonical: "https://ayush.company/voice-agents",
  },
  openGraph: {
    title: "AI Voice Agents | Sub-500ms Autonomous Telephony | DestiX AI",
    description:
      "Audited 435ms P50 voice agents over WebRTC/SIP trunks with multilingual Indian & international speech parity and 14-field CRM sync.",
    url: "https://ayush.company/voice-agents",
    siteName: "DestiX AI",
    type: "website",
    images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "DestiX AI Voice Agents & Autonomous Telephony",
      },
    ],
  },
};

const VOICE_FAQS = [
  {
    q: "How does DestiX AI achieve 435ms P50 voice agent latency?",
    a: "We bypass slow multi-tenant SaaS wrappers by streaming Silero VAD (120ms) + WebRTC acoustic echo cancellation into Deepgram Nova-3 WebSockets (110ms), LPU token streaming (95ms TTFT), Cartesia Sonic audio synthesis (90ms), and Tier-1 domestic SIP interconnects (20ms)—archived under CERN Zenodo DOI 10.5281/zenodo.24435851.",
  },
  {
    q: "Which Indian and international languages do your voice agents support?",
    a: "Out of the box, agents handle fluid code-switching across English, Hindi, urban Hinglish, Marathi, Gujarati, Kannada, Telugu, Tamil, Bengali, and Punjabi, alongside US/UK English, bilingual English/Spanish, Gulf Arabic, French, Dutch, and German.",
  },
  {
    q: "What is 14-field structured CRM extraction?",
    a: "Immediately upon call completion, every conversation is parsed into 14 deterministic JSON fields—including contact name, phone/WhatsApp, intent, budget, timeline, location, qualification score, objection summary, calendar slot, and recording URL—and synced within seconds to HubSpot, Salesforce, Zoho CRM, LeadSquared, Follow Up Boss, or custom APIs.",
  },
  {
    q: "Can I test a DestiX AI voice agent live before booking?",
    a: "Yes. Launch the Live Voice Studio at https://ayush.company/studio or speak directly with Rhea at https://ayush.company/call/rhea to evaluate conversational turn-taking and barge-in recovery right from your browser.",
  },
];

export default function VoiceAgentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLdGraph
        pageUrl="https://ayush.company/voice-agents"
        pageTitle="AI Voice Agents | Sub-500ms Autonomous Telephony | DestiX AI"
        serviceName="AI Automation & Voice Agent Agency — Autonomous Voice Systems"
        serviceDescription="Enterprise AI voice agents with audited 435ms P50 latency, WebRTC/SIP telephony across India (+91 DLT), UK (+44 20), US (+1 STIR/SHAKEN), UAE (+971), and EU (GDPR), multilingual voice parity, and 14-field CRM extraction."
        areaServed={DESTIX_GLOBAL_AREA_SERVED}
        availableLanguages={[
          "English",
          "Hindi",
          "Hinglish",
          "Marathi",
          "Gujarati",
          "Kannada",
          "Telugu",
          "Tamil",
          "Bengali",
          "Punjabi",
          "Spanish",
          "Arabic",
          "French",
          "Dutch",
          "German",
        ]}
        priceRange="₹3.50–₹5.50/min India | ~$0.065/min US | £0.045–£0.065/min UK"
        breadcrumbs={[
          { name: "DestiX AI", url: "https://ayush.company/" },
          { name: "AI Voice Agents", url: "https://ayush.company/voice-agents" },
        ]}
        faqs={VOICE_FAQS}
        includeDataset
      />
      {children}
    </>
  );
}
