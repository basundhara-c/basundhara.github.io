import type { MetadataRoute } from "next";

import { portfolio, type Talk } from "@/lib/portfolio-data";

export const dynamic = "force-static";

// Sitemaps may only list this site's own URLs. Talk recordings are embedded on
// the home page, so they're declared as video entries for that URL, which
// makes them eligible for Google video results.
export default function sitemap(): MetadataRoute.Sitemap {
  const videos = portfolio.talks.flatMap((talk: Talk) =>
    talk.youtubeId
      ? [
          {
            title: talk.title,
            description: talk.description,
            thumbnail_loc: `https://i.ytimg.com/vi/${talk.youtubeId}/maxresdefault.jpg`,
            player_loc: `https://www.youtube.com/embed/${talk.youtubeId}`,
          },
        ]
      : [],
  );

  return [
    {
      url: `${portfolio.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${portfolio.siteUrl}/opengraph-image.png`],
      videos,
    },
  ];
}
