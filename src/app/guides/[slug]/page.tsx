import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideDetailView from "@/components/GuideDetailView";
import { getAllDynamicGuideSlugs, getGuideBySlug } from "@/data/guides/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDynamicGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getGuideBySlug(slug);

  if (!data) {
    return {
      title: "Engineering Guides & Technical Specifications | DestiX AI",
      description: "Voice AI, WhatsApp API, Automation, SEO & AEO technical specifications.",
    };
  }

  const canonical = `https://ayush.company/guides/${data.slug}`;
  const pageTitle = data.title.includes("DestiX AI") ? data.title : `${data.title} | DestiX AI`;

  return {
    title: pageTitle,
    description: data.metaDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: pageTitle,
      description: data.metaDescription,
      url: canonical,
      siteName: "DestiX AI",
      type: "article",
    },
  };
}

export default async function DynamicGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getGuideBySlug(slug);

  if (!data) {
    notFound();
  }

  const canonical = `https://ayush.company/guides/${data.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${canonical}#article`,
        "headline": data.h1,
        "description": data.metaDescription,
        "url": canonical,
        "mainEntityOfPage": canonical,
        "datePublished": "2026-11-29T00:00:00+05:30",
        "dateModified": "2026-11-30T00:00:00+05:30",
        "author": {
          "@type": "Person",
          "name": "Ayush Meena",
          "jobTitle": "Principal AI Systems Architect",
          "url": "https://ayush.company/about",
          "email": "ayushmeenadestixai@gmail.com",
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
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://ayush.company/guides" },
          { "@type": "ListItem", "position": 3, "name": data.categoryLabel, "item": canonical },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        "mainEntity": data.faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a,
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
      <GuideDetailView data={data} />
    </>
  );
}
