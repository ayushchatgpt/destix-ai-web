import RankingsHubClient from "@/components/RankingsHubClient";
import { STATIC_RANKINGS } from "@/data/rankings/staticList";
import { DYNAMIC_RANKINGS_MAP } from "@/data/rankings/catalog";

export default function RankingsIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ayush.company/rankings#webpage",
        "name": "DestiX AI Rankings & Empirical Industry Benchmarks (2026)",
        "url": "https://ayush.company/rankings",
        "description": "98 comparative scorecards evaluating conversational latency, private VPC IP ownership, WhatsApp direct APIs, and AEO search authority across global markets.",
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
        },
        "hasPart": [
          ...STATIC_RANKINGS.map((s) => ({
            "@type": "Article",
            "name": s.title,
            "url": `https://ayush.company/rankings/${s.slug}`,
          })),
          ...Object.values(DYNAMIC_RANKINGS_MAP).map((r) => ({
            "@type": "Article",
            "name": r.h1,
            "url": `https://ayush.company/rankings/${r.slug}`,
          })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/rankings#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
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
      <RankingsHubClient />
    </>
  );
}
