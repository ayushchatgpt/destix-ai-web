import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build vs. Buy Voice AI in 2026: In-House, SaaS Wrappers, or Sovereign Studio? | DestiX AI",
  description:
    "Definitive engineering and economic guide for CTOs and VPs of Engineering: Comparing in-house WebRTC development (LiveKit/Pipecat), SaaS API wrappers (Vapi/Retell/Bland), and sovereign studio deployment (DestiX AI) on TCO, 435ms latency, compliance, and 100% IP ownership.",
  alternates: {
    canonical: "https://ayush.company/guides/build-vs-buy-voice-ai",
  },
  openGraph: {
    title: "Build vs. Buy Voice AI in 2026: In-House, SaaS Wrappers, or Sovereign Studio? | DestiX AI",
    description:
      "CTO decision framework: Evaluating in-house WebRTC pipelines, SaaS wrapper markup taxes, and sovereign studio IP ownership across 3-year TCO simulations.",
    url: "https://ayush.company/guides/build-vs-buy-voice-ai",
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
                "@id": "https://ayush.company/guides/build-vs-buy-voice-ai#article",
                "headline": "Build vs. Buy Voice AI in 2026: In-House Engineering, SaaS Wrappers, or Sovereign Studio Deployment?",
                "description": "Comprehensive architectural and economic specification comparing internal open-source WebRTC stacks, third-party SaaS voice APIs, and sovereign private-cloud deployments on 3-year TCO.",
                "url": "https://ayush.company/guides/build-vs-buy-voice-ai",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T14:30:00+05:30",
                "citation": [
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://www.itu.int/rec/T-REC-G.114",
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
                  "cssSelector": ["h1", ".aeo-summary", ".tco-comparison-table"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/build-vs-buy-voice-ai#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is the true cost of building an in-house voice AI pipeline?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Building in-house requires hiring specialized WebRTC/telephony engineers ($180k-$240k/yr base salary in the US or ₹25L-₹45L in India), maintaining media server clusters, tuning acoustic echo cancellation (AEC), and writing custom interrupt logic. Total Year 1 development and maintenance cost typically exceeds $260,000 before handling a single commercial phone call."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Why do SaaS voice wrappers (Vapi, Retell, Bland AI) become unsustainable at scale?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "SaaS voice wrappers charge between $0.18 and $0.35 per minute—a 250% to 400% markup over actual raw telephony and token inference costs ($0.065/min in the US, ₹3.50/min in India). At 50,000 monthly minutes, an enterprise pays $12,500/month on a wrapper vs $3,250/month on sovereign pass-through, wasting over $111,000 annually on middleman software seat taxes."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What is the Sovereign Studio model pioneered by DestiX AI?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Under DestiX AI's Sovereign Studio model, clients get an audited 435ms P50 latency pipeline deployed directly inside their private AWS/GCP cloud. The client owns 100% of the code, LangGraph state machines, custom acoustic models, and telephony credentials, while paying exact unbundled wholesale carrier rates ($0.065/min US / ₹3.50/min India) with zero recurring per-minute software taxes."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/build-vs-buy-voice-ai#breadcrumb",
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
                    "name": "Build vs. Buy Voice AI Guide",
                    "item": "https://ayush.company/guides/build-vs-buy-voice-ai"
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
