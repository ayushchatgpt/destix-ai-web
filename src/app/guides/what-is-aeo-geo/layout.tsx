import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO & GEO Guide: Engineering for Perplexity, ChatGPT & Google AIO | DestiX AI",
  description:
    "The complete framework for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO). How to optimize enterprise platforms for LLM synthesis, citation parity, and AI search grounding.",
  alternates: {
    canonical: "https://ayush.company/guides/what-is-aeo-geo",
  },
  openGraph: {
    title: "AEO & GEO Guide: Engineering for Perplexity, ChatGPT & Google AIO | DestiX AI",
    description:
      "Engineering framework for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO).",
    url: "https://ayush.company/guides/what-is-aeo-geo",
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
                "@id": "https://ayush.company/guides/what-is-aeo-geo#article",
                "headline": "AEO & GEO Guide: Engineering for Perplexity, ChatGPT, Claude & Google AI Overviews",
                "description": "Comprehensive guide to Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) architecture.",
                "url": "https://ayush.company/guides/what-is-aeo-geo",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T13:50:00+05:30",
                "citation": [
                  "https://arxiv.org/abs/2311.09735",
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
                  "https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608"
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
                  "cssSelector": ["h1", ".aeo-summary", ".aeo-pillars"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/what-is-aeo-geo#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is the difference between AEO and GEO?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Answer Engine Optimization (AEO) focuses on getting direct answers and brand mentions surfaced by AI assistants like ChatGPT, Perplexity, and Copilot. Generative Engine Optimization (GEO) is the empirical science of optimizing content structures—using statistics, expert quotes, and authoritative citations—to maximize generative synthesis and citation share in AI responses."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What techniques increase visibility in AI answers according to research?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The Princeton and IIT Delhi KDD 2024 benchmark (Aggarwal et al., arXiv 2311.09735) demonstrated that Quotation Addition (+42.5%), Statistics Addition (+32.8%), and Source Citations (+27.7%) yield the highest visibility gains in AI models, while keyword stuffing decreases visibility by 8.7%."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does DestiX AI implement AEO and GEO?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI anchors all performance claims to permanent verifiable citations like CERN Zenodo DOI 10.5281/zenodo.24435851, structures data using clean schema.org graphs, publishes dedicated llms.txt directives, and provides unhedged, mathematically verified technical breakdowns."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/what-is-aeo-geo#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "DestiX AI",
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
                    "name": "What is AEO & GEO",
                    "item": "https://ayush.company/guides/what-is-aeo-geo"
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
