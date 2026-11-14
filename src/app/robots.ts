import type { MetadataRoute } from "next";

import { portfolio } from "@/lib/portfolio-data";

export const dynamic = "force-static";

// AI crawlers are listed explicitly so the site is citable by answer engines,
// even if a crawler's default policy changes.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${portfolio.siteUrl}/sitemap.xml`,
    host: portfolio.siteUrl,
  };
}
