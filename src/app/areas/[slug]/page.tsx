import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaClientView from "./AreaClientView";
import { clampDescription, clampTitle } from "@/lib/seo-meta";

interface AreaData {
  slug: string;
  name: string;
  title: string;
  city: string;
  state: string;
  badge: string;
  summary: string;
  focus: string;
  telephony: string;
  landmarks: string[];
  painPoints: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

const areasData: Record<string, AreaData> = {
  "connaught-place": {
    slug: "connaught-place",
    name: "Connaught Place (CP), New Delhi",
    title: "AI Voice Agents in Connaught Place (CP), New Delhi | DestiX AI",
    city: "New Delhi",
    state: "Delhi NCR",
    badge: "GLOBAL HQ // CENTRAL BUSINESS DISTRICT",
    summary:
      "Enterprise AI voice agent and telecalling infrastructure in Connaught Place, New Delhi. Sub-435ms voice turn-taking, +91 11 landline PRI routing via Tata Tele, and automated CRM intake for legal practices, corporate headquarters, and institutional wealth desks.",
    focus: "Corporate Legal Intake, Institutional Wealth Desks, Executive Reception",
    telephony: "+91 11 Landline PRI Trunks via Tata Telecommunications (TRAI 140/160 DLT)",
    landmarks: [
      "Barakhamba Road & Tolstoy Marg Corporate Corridor",
      "Janpath & Kasturba Gandhi Marg Financial Corridors",
      "Outer & Inner Circles of Connaught Place",
      "Shivaji Stadium & Rajiv Chowk Transit Interconnects",
    ],
    painPoints: [
      "High-value legal and wealth inquiries arriving after business hours going to voicemail",
      "Receptionist staff turnover causing dropped inbound calls and delayed client intake",
      "Manual appointment logging causing double bookings and missed consultation slots",
    ],
    benefits: [
      "Zero-hold 24/7 inbound call answering under 2 rings with sub-180ms speech interruption recovery",
      "Automatic legal conflict screening and high-intent prospect qualification",
      "Instant WhatsApp consultation confirmation and Outlook/Google Calendar synchronization",
      "100% private cloud IP ownership with zero recurring SaaS platform markups",
    ],
    faqs: [
      {
        q: "Does DestiX AI have an on-site presence in Connaught Place?",
        a: "Yes. Connaught Place is the central global headquarters of DestiX AI (https://ayush.company). Principal AI Systems Architect Ayush Meena directs all enterprise deployments from our New Delhi headquarters, providing in-person architecture sessions and on-premise carrier integration.",
      },
      {
        q: "What telephony numbers are provided for Connaught Place businesses?",
        a: "We provision dedicated +91 11 Delhi geographic landline PRI trunks through Tata Telecommunications and Airtel Enterprise, fully compliant with TRAI TCCCPR 2018 regulations and DLT template registrations.",
      },
      {
        q: "What is the voice latency for calls in Connaught Place?",
        a: "DestiX AI delivers an audited 435ms P50 latency (CERN Zenodo DOI: 10.5281/zenodo.25707755), completely indistinguishable from human conversation with authentic English, Hindi, and colloquial Hinglish code-switching.",
      },
    ],
  },
  "cyber-city-gurgaon": {
    slug: "cyber-city-gurgaon",
    name: "DLF Cyber City, Gurugram",
    title: "AI Voice Agents in DLF Cyber City, Gurugram | DestiX AI",
    city: "Gurugram",
    state: "Delhi NCR",
    badge: "TECH ENTERPRISE & FORTUNE 500",
    summary:
      "Enterprise conversational voice agents for B2B SaaS companies, IT consultancies, and MNC shared services in DLF Cyber City and Cyber Hub, Gurugram. Automated speed-to-lead outbound calls, demo scheduling, and +91 124 PRI carrier interconnects.",
    focus: "Enterprise SaaS Demo Booking, IT Consulting Inquiries, 24/7 Front Desk",
    telephony: "+91 124 Landline PRI Trunks via Airtel Enterprise (TRAI DLT Compliant)",
    landmarks: [
      "DLF Cyber Hub & Building 5, 8, 9, 10, 14 Complex",
      "DLF Phase 2 & Phase 3 Enterprise Corridors",
      "Udyog Vihar Phase 1 through 5 IT Corridors",
      "Rapid Metro Cyber City Transit Loop",
    ],
    painPoints: [
      "High inbound ad spend on Meta and Google Ads with lead conversion dropping due to 2+ hour callback delays",
      "B2B software demo requests going cold over weekends and evening shifts",
      "Manual SDR qualification taking up 70% of senior sales engineers' time",
    ],
    benefits: [
      "Sub-45-second automated outbound phone qualification from inbound web forms",
      "BANT qualification scoring leads based on employee count, timeline, and tech stack",
      "Direct two-way calendar dispatch into HubSpot and Salesforce sales directors' calendars",
      "Wholesale carrier pass-through at ₹3.50 to ₹5.50/min with zero monthly seat taxes",
    ],
    faqs: [
      {
        q: "How fast can DestiX AI call a lead after they fill out a demo form in Cyber City?",
        a: "Under 45 seconds. Our webhook integration catches inbound form submissions from HubSpot, Salesforce, or web forms instantly, triggers our low-latency voice pipeline, and connects the prospect while their screen is still open.",
      },
      {
        q: "Can the voice agent speak professional Indian English and Hinglish?",
        a: "Yes. DestiX AI uses custom fine-tuned acoustic models that handle professional Indian English, American corporate accents, and natural conversational Hinglish with sub-180ms interruption recovery.",
      },
    ],
  },
  "golf-course-road": {
    slug: "golf-course-road",
    name: "Golf Course Road & Extension, Gurugram",
    title: "AI Voice Agents for Golf Course Road Luxury Real Estate | DestiX AI",
    city: "Gurugram",
    state: "Delhi NCR",
    badge: "LUXURY REAL ESTATE CORRIDOR",
    summary:
      "Specialized autonomous voice agents for ultra-luxury residential developers and prime brokerages along Golf Course Road and Golf Course Extension (DLF Camellias, Magnolias, Privana, M3M Altitude, Smartworld). Sub-45s speed to lead and WhatsApp brochure dispatch.",
    focus: "Ultra-Luxury Residential Real Estate (₹5 Cr to ₹50 Cr+ Properties), Site Visit Scheduling",
    telephony: "Sub-45s Webhook Intercept & Instant WhatsApp Gate Pass Delivery",
    landmarks: [
      "DLF Camellias, Magnolias, and Aralias Ultra-Luxury Corridors",
      "DLF Privana & Sector 76-77 Master Developments",
      "Golf Course Extension Road (M3M Altitude, Golfestate, Smartworld One DXP)",
      "Sector 42, 53, 54 Metro Stations & Horizon Center",
    ],
    painPoints: [
      "Prospective buyers for ₹5 Cr to ₹25 Cr+ apartments abandoning interest if not contacted within 5 minutes",
      "Human telecallers failing to sound natural, asking robotic survey questions and alienating HNW prospects",
      "Brochures, site visit location pins, and gate passes taking hours to reach buyers via email",
    ],
    benefits: [
      "Under 45-second phone engagement with warm, authentic Hinglish conversational luxury etiquette",
      "Screens budget, resident vs investor status, configuration (3/4/5 BHK / Penthouse), and urgency",
      "Instant automated WhatsApp brochure, floor plan, and digital site gate-pass dispatch under 5 seconds",
      "Guaranteed 5x Hurdle Rate ROI contract: engineering continues at zero fee until modeled sales targets are hit",
    ],
    faqs: [
      {
        q: "Why do Golf Course Road luxury developers choose DestiX AI over human telecallers?",
        a: "Speed and conversion. 78% of luxury real estate buyers purchase from the developer that responds first. DestiX AI dials leads in under 45 seconds, maintains authentic conversational tone, delivers WhatsApp collateral in under 5 seconds, and never suffers from staff turnover or missed shifts.",
      },
      {
        q: "Can the voice agent route high-priority ₹15 Cr+ buyers to senior sales directors?",
        a: "Yes. When a caller verifies budget requirements above ₹10 Cr or indicates immediate check readiness, the system executes an automated SIP warm transfer directly to the assigned senior VP's mobile phone.",
      },
    ],
  },
  "sector-62-noida": {
    slug: "sector-62-noida",
    name: "Sector 62 & Expressway, Noida",
    title: "AI Voice Agents in Sector 62 & Expressway, Noida | DestiX AI",
    city: "Noida",
    state: "Delhi NCR",
    badge: "IT PARKS, BPO & HEALTHCARE",
    summary:
      "Autonomous 24/7 AI voice receptionists and lead triage infrastructure for hospital networks, BPOs, and software centers in Sector 62 and along the Noida Expressway. Local +91 120 landlines and zero-hold patient scheduling.",
    focus: "Hospital Patient Scheduling, Clinic Triage, BPO High-Volume Lead Qualification",
    telephony: "+91 120 Local Landlines & TRAI DLT Virtual DIDs",
    landmarks: [
      "Sector 62 Institutional & IT Park Hub",
      "Noida Expressway Healthcare & Corporate Corridor (Sector 128, 137, 142)",
      "Sector 18 & Atta Commercial Center",
      "Fortis Hospital & Jaypee Hospital Corridors",
    ],
    painPoints: [
      "Hospital phone lines jammed during morning peak hours (8 AM - 11 AM) leading to 40%+ dropped calls",
      "Patients unable to book, reschedule, or check doctor availability after 8 PM",
      "High human receptionist cost with repetitive answers to standard timing and OPD inquiries",
    ],
    benefits: [
      "Answers 100% of incoming patient phone calls within two rings with zero queue hold times",
      "Full doctor OPD calendar lookup and automated slot reservation via Cal.com and hospital EHRs",
      "Automated WhatsApp appointment confirmations, pre-consultation instructions, and clinic location maps",
      "Reduces clinic and hospital phone overhead by 70% while improving patient show-up rates by 44%",
    ],
    faqs: [
      {
        q: "How does DestiX AI handle patient scheduling for Noida hospitals and clinics?",
        a: "The voice agent answers in natural Hindi or English, asks the caller about their symptoms or desired doctor specialty, checks real-time slot availability, books the appointment directly into the hospital system, and sends a WhatsApp confirmation with location directions in seconds.",
      },
    ],
  },
  "aerocity": {
    slug: "aerocity",
    name: "Aerocity & Worldmark, New Delhi",
    title: "AI Voice Agents in Aerocity & Worldmark, New Delhi | DestiX AI",
    city: "New Delhi",
    state: "Delhi NCR",
    badge: "HOSPITALITY & GLOBAL TRADE",
    summary:
      "Multilingual conversational voice telephony for luxury hotels, fine-dining flagships, and international corporate suites across Aerocity and Worldmark, New Delhi. 24/7 guest concierge, booking reservations, and international transit VIP handling.",
    focus: "Luxury Hospitality Flagships, Corporate Event Booking, Multilingual Concierge",
    telephony: "Multilingual Code-Switching (English, Hindi, Arabic, French)",
    landmarks: [
      "Worldmark 1, 2, and 3 Commercial Towers",
      "Aerocity Luxury Hotel Belt (JW Marriott, Andaz, Pullman, Roseate)",
      "Indira Gandhi International Airport (Terminal 3 VIP Corridor)",
      "Delhi Metro Airport Express Aerocity Station",
    ],
    painPoints: [
      "International guests calling from overseas time zones unable to get answers due to local front-desk shift changes",
      "Multilingual language barriers leading to miscommunicated event reservations and room requests",
      "Slow response times on banquet and corporate hall booking inquiries",
    ],
    benefits: [
      "24/7 zero-hold guest concierge answering instantly in native English, Hindi, Arabic, and French",
      "Autonomous corporate banquet and private dining reservation scheduling with real-time table sync",
      "Instant WhatsApp booking summary, dress code policy, and valet parking gate passes delivered to guests",
      "Seamless warm handoff to hotel duty managers for VIP delegations and presidential suite inquiries",
    ],
    faqs: [
      {
        q: "Can the voice agent handle international callers with different accents in Aerocity?",
        a: "Yes. DestiX AI utilizes multi-accent speech recognition tuned across British, American, Middle Eastern, and European accents with sub-500ms voice parity and natural turn-taking.",
      },
    ],
  },
  "greater-kailash": {
    slug: "greater-kailash",
    name: "Greater Kailash & South Delhi",
    title: "AI Voice Agents for South Delhi Clinics & Wealth Desks | DestiX AI",
    city: "South Delhi",
    state: "Delhi NCR",
    badge: "CLINICAL TRIAGE & ULTRA-HNW",
    summary:
      "Bespoke voice receptionist pipelines for premium dermatology clinics, aesthetic surgery centers, and boutique family offices in Greater Kailash (GK-1, GK-2), Defence Colony, and South Extension. High-trust, empathetic phone consultation scheduling.",
    focus: "Aesthetic Surgery Clinics, Dental Practices, Family Office Private Wealth",
    telephony: "Two-Way Calendar Sync (Google Calendar, Outlook, Cal.com)",
    landmarks: [
      "Greater Kailash 1 (M-Block & N-Block Markets)",
      "Greater Kailash 2 (M-Block Luxury Corridor & Savitri Complex)",
      "Defence Colony & South Extension Medical Hubs",
      "Hauz Khas & Green Park Private Specialist Practices",
    ],
    painPoints: [
      "Affluent patients feeling uncomfortable with impersonal IVR phone menus and abandoning calls",
      "High no-show rates on ₹5,000+ specialist aesthetic consultations",
      "Receptionists overwhelmed with calls while handling patients in the physical waiting room",
    ],
    benefits: [
      "Warm, empathetic, personalized conversational answering that sounds like an experienced senior concierge",
      "Automated pre-screening of procedure interest (cosmetic dermatology, implants, anti-aging therapies)",
      "Automated WhatsApp appointment confirmations with deposit links that reduce patient no-shows by 44%",
      "Pass-through carrier pricing at ₹3.50/min with zero monthly software license taxes",
    ],
    faqs: [
      {
        q: "Will high-net-worth South Delhi patients know they are speaking with an AI voice agent?",
        a: "DestiX AI achieves an audited 435ms P50 latency with natural breathing pauses, authentic tonal inflections, and instant speech interruption recovery. Most callers assume they are speaking with an exceptionally articulate private medical concierge.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(areasData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = areasData[slug];

  if (!area) {
    return {
      title: "Micro-Local AI Voice Agent Area | DestiX AI",
      description: "Enterprise conversational voice telephony micro-markets.",
    };
  }

  const pageTitle = clampTitle(area.title, 60);
  const pageDescription = clampDescription(area.summary, 155);

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `https://ayush.company/areas/${area.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://ayush.company/areas/${area.slug}`,
      siteName: "DestiX AI",
      locale: "en_IN",
      type: "article",
    },
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = areasData[slug];

  if (!area) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://ayush.company/areas/${area.slug}/#service`,
        "name": `DestiX AI // ${area.name} Voice Telephony Hub`,
        "description": area.summary,
        "provider": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
          "email": "destix@ayush.company",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Connaught Place",
            "addressLocality": "New Delhi",
            "postalCode": "110001",
            "addressCountry": "IN",
          },
        },
        "areaServed": {
          "@type": "Place",
          "name": `${area.name}, ${area.state}, India`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `https://ayush.company/areas/${area.slug}/#faq`,
        "mainEntity": area.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://ayush.company/areas/${area.slug}/#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Micro-Areas", "item": "https://ayush.company/areas" },
          { "@type": "ListItem", "position": 3, "name": area.name, "item": `https://ayush.company/areas/${area.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AreaClientView area={area} />
    </>
  );
}
