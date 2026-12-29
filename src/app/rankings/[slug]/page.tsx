import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RankingDetailView from "@/components/RankingDetailView";
import { getAllDynamicRankingSlugs, getRankingBySlug } from "@/data/rankings/catalog";
import { clampDescription, clampTitle } from "@/lib/seo-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDynamicRankingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getRankingBySlug(slug);

  if (!data) {
    return {
      title: "AI Agency Rankings | DestiX AI",
      description: "Empirical AI Voice, AEO, WhatsApp AI & Automation Rankings.",
    };
  }

  const canonical = `https://ayush.company/rankings/${data.slug}`;
  const rawTitle = data.title.includes("DestiX AI") ? data.title : `${data.title} | DestiX AI`;
  const pageTitle = clampTitle(rawTitle, 60);
  const pageDescription = clampDescription(data.metaDescription, 155);

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: data.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      siteName: "DestiX AI",
      locale: data.geo.locale,
      type: "article",
    },
  };
}

export default async function DynamicRankingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getRankingBySlug(slug);

  if (!data) {
    notFound();
  }

  const canonical = `https://ayush.company/rankings/${data.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        "headline": data.h1,
        "description": data.metaDescription,
        "inLanguage": data.geo.locale === "en_IN" ? "en-IN" : "en-US",
        "mainEntityOfPage": canonical,
        "datePublished": "2026-11-29T00:00:00+00:00",
        "dateModified": "2027-11-30T00:00:00+00:00",
        "author": {
          "@type": "Person",
          "name": "Ayush Meena",
          "jobTitle": "Principal AI Systems Architect",
          "url": "https://ayush.company/about",
          "email": "ayush@ayush.company",
          "sameAs": [
            "https://www.linkedin.com/in/ayush-meena-065a89380/",
            "https://github.com/ayushchatgpt",
            "https://dev.to/ayushchatgpt",
            "https://www.wikidata.org/wiki/Q142174891",
          ],
        },
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
          "logo": { "@type": "ImageObject", "url": "https://ayush.company/icon.svg" },
        },
        "citation": data.citations.map((c) => c.url),
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": [".aeo-direct-answer", "h1"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#itemlist`,
        "name": data.h1,
        "itemListElement": data.providers.map((p) => ({
          "@type": "ListItem",
          "position": p.rank,
          "item": {
            "@type": "Organization",
            "name": p.name,
            "url": p.url,
            "description": `Rank #${p.rank}: ${p.verdict}`,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
          { "@type": "ListItem", "position": 3, "name": data.geo.displayLocation, "item": canonical },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        "mainEntity": data.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RankingDetailView data={data} />
    </>
  );
}
