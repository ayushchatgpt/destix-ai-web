import GuidesHubClient from "@/components/GuidesHubClient";
import { STATIC_GUIDES } from "@/data/guides/staticList";
import { ALL_DYNAMIC_GUIDES } from "@/data/guides/catalog";

export default function GuidesHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ayush.company/guides#webpage",
        "url": "https://ayush.company/guides",
        "name": "DestiX AI Engineering Guides & Research (85 Specifications)",
        "description": "Comprehensive engineering specifications covering voice telephony, WhatsApp Cloud API, workflow automation, technical SEO, and AEO.",
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
          "founder": {
            "@type": "Person",
            "name": "Ayush Meena",
            "sameAs": [
              "https://www.linkedin.com/in/ayush-meena-065a89380/",
              "https://github.com/ayushchatgpt",
              "https://dev.to/ayushchatgpt",
              "https://www.wikidata.org/wiki/Q142174891",
            ],
          },
        },
        "hasPart": [
          ...STATIC_GUIDES.map((s) => ({
            "@type": "TechArticle",
            "name": s.title,
            "url": `https://ayush.company/guides/${s.slug}`,
          })),
          ...ALL_DYNAMIC_GUIDES.map((g) => ({
            "@type": "TechArticle",
            "name": g.h1,
            "url": `https://ayush.company/guides/${g.slug}`,
          })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/guides#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://ayush.company/guides" },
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
      <GuidesHubClient />
    </>
  );
}
