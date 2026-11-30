import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "GoogleOther",
          "Google-Extended",
          "Bingbot",
          "DuckDuckBot",
          "DuckAssistBot",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "Claude-Web",
          "anthropic-ai",
          "MistralAI-User",
          "YouBot",
          "Applebot",
          "Applebot-Extended",
          "Amazonbot",
          "cohere-ai",
          "CCBot",
          "Bytespider",
          "Meta-ExternalAgent",
          "FacebookBot",
        ],
        allow: ["/", "/_next/static/", "/api/mcp"],
        disallow: [
          "/api/concierge-lead",
          "/api/diagnostic-booking",
          "/api/lead-summary",
          "/api/trigger-demo-call",
        ],
      },
    ],
    sitemap: "https://ayush.company/sitemap.xml",
    host: "https://ayush.company",
  };
}
