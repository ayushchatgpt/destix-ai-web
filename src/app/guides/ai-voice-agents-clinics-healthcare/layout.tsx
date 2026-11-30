import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling & Triage | DestiX AI",
  description:
    "How modern clinics, diagnostic chains, and hospitals deploy sub-450ms AI voice agents to automate OPD appointment booking, slash patient no-shows from 28% to 6%, handle morning call surges, and ensure DPDP Act & HIPAA compliance.",
  alternates: {
    canonical: "https://ayush.company/guides/ai-voice-agents-clinics-healthcare",
  },
  openGraph: {
    title: "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling & Triage | DestiX AI",
    description:
      "Operational blueprint: Deploying compliant, sub-450ms conversational voice agents for hospital OPD scheduling, triage routing, and reducing missed patient appointments.",
    url: "https://ayush.company/guides/ai-voice-agents-clinics-healthcare",
    siteName: "DestiX AI",
    type: "article",
  },
};

export default function Layout({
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
            "@graph": [
              {
                "@type": "TechArticle",
                "@id": "https://ayush.company/guides/ai-voice-agents-clinics-healthcare#article",
                "headline": "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling, Triage, and No-Show Elimination",
                "description": "Comprehensive clinical and architectural blueprint for deploying conversational voice bots across hospitals, dental practices, and diagnostic centers with zero patient wait times.",
                "url": "https://ayush.company/guides/ai-voice-agents-clinics-healthcare",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T14:26:00+05:30",
                "citation": [
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2705608/",
                  "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023",
                  "https://arxiv.org/abs/2311.09735"
                ],
                "author": {
                  "@type": "Person",
                  "name": "Ayush Meena",
                  "jobTitle": "Principal AI Systems Architect",
                  "url": "https://ayush.company/about",
                  "sameAs": [
                    "https://www.linkedin.com/in/ayush-meena-065a89380/",
                    "https://github.com/ayushchatgpt",
                    "https://dev.to/ayushchatgpt",
                    "https://www.wikidata.org/wiki/Q142174891"
                  ]
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "DestiX AI",
                  "url": "https://ayush.company"
                },
                "speakable": {
                  "@type": "SpeakableSpecification",
                  "cssSelector": ["h1", ".aeo-summary", ".healthcare-economics-table"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/ai-voice-agents-clinics-healthcare#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "How does an AI voice agent reduce patient no-show rates in clinics?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Outpatient departments (OPDs) and private clinics face a 22% to 30% no-show rate, causing wasted doctor consultation slots. An AI voice agent automatically calls patients 24 hours prior to their appointment, verifies attendance in their native language (Hindi, English, regional dialects), and allows 1-click voice rescheduling. If the patient reschedules, the slot is immediately released for waitlisted patients, slashing no-shows down to under 7%."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does the AI voice agent handle medical emergencies during calls?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI employs hard deterministic emergency triage filters. If a caller reports acute symptoms like severe chest pain, sudden numbness, uncontrolled bleeding, or shortness of breath, the LLM stops scheduling and executes an emergency SIP transfer protocol to the hospital's on-call casualty desk while advising the caller to dial emergency services immediately."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is DestiX AI compliant with the Indian DPDP Act 2023 and US HIPAA?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. DestiX AI deploys within sovereign client VPCs (AWS Mumbai/Delhi or US-East). Under Section 5 of India's DPDP Act 2023, the agent delivers an upfront audio consent notice. Audio streams and call transcripts are encrypted at rest using AES-256 with KMS keys owned by the hospital, ensuring full HIPAA Business Associate Agreement (BAA) and DPDP compliance."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can the AI voice agent integrate with EHR and Hospital Management Systems (HMIS)?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. DestiX AI connects via secure FHIR and REST APIs to Epic, Cerner, Practo, Kareo, and custom hospital management systems, synchronizing doctor availability calendars and patient appointment bookings in real time."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/ai-voice-agents-clinics-healthcare#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://ayush.company"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Guides",
                    "item": "https://ayush.company/guides"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "AI Voice Agents for Clinics & Healthcare",
                    "item": "https://ayush.company/guides/ai-voice-agents-clinics-healthcare"
                  }
                ]
              }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
