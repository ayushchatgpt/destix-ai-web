export type GuideCategory =
  | "voice-ai"
  | "whatsapp"
  | "ai-automation"
  | "web-engineering"
  | "software-engineering"
  | "seo"
  | "aeo";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeOrFormula?: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuidePageData {
  slug: string;
  category: GuideCategory;
  categoryLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  readTime: string;
  directAnswer: string;
  keyStats: { label: string; value: string }[];
  sections: GuideSection[];
  comparisonTable: GuideTable;
  checklistTitle: string;
  checklist: string[];
  founderQuote: string;
  faqs: { q: string; a: string }[];
  relatedGuides: { slug: string; title: string }[];
  relatedRanking?: { slug: string; title: string };
  citations: { label: string; url: string }[];
}
