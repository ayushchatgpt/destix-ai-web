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
                "author": {
                  "@type": "Person",
                  "name": "Ayush Meena",
                  "jobTitle": "Principal AI Systems Architect",
                  "url": "https://ayush.company/about",
                  "sameAs": [
                    "https://www.linkedin.com/in/ayush-meena-destixai",
                    "https://github.com/ayushchatgpt",
                    "https://dev.to/ayushchatgpt",
                    "https://zenodo.org/records/14435851"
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
