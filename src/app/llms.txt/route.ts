import { portfolio } from "@/lib/portfolio-data";

export const dynamic = "force-static";

// Plain-markdown site summary for LLMs and answer engines (llmstxt.org).
function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${portfolio.name}`,
    "",
    `> ${portfolio.description}`,
    "",
    `Focus areas: ${portfolio.focusAreas.join(", ")}.`,
    "",
    "## Experience",
    "",
    ...portfolio.timeline.map(
      (entry) => `- ${entry.title} (${entry.period}): ${entry.description}`,
    ),
    "",
    "## Talks",
    "",
    ...portfolio.talks.map((talk) => {
      const url = "videoUrl" in talk ? talk.videoUrl : talk.eventUrl;
      return `- [${talk.title}](${url}): ${talk.event}, ${talk.date}. ${talk.description}`;
    }),
    "",
    "## Writing",
    "",
    ...portfolio.externalWriting.flatMap((item) =>
      item.links.map((link) => {
        const coauthor =
          "coauthoredWith" in link
            ? ` Co-authored with ${link.coauthoredWith}.`
            : "";
        return `- [${item.title}, ${link.label}](${link.href}): ${item.publisher}, ${item.date}.${coauthor}`;
      }),
    ),
    "",
    "## Publications",
    "",
    ...portfolio.publications.map((publication) => {
      const url = "links" in publication ? publication.links[0].href : undefined;
      const title = url ? `[${publication.title}](${url})` : publication.title;
      const summary = "summary" in publication ? ` ${publication.summary}` : "";
      return `- ${title}: ${publication.venue}, ${publication.year}.${summary}`;
    }),
    "",
    "## Profiles",
    "",
    `- [Website](${portfolio.siteUrl}/)`,
    ...portfolio.profileLinks
      .filter((link) => link.kind !== "email")
      .map((link) => `- [${link.label}](${link.href})`),
    "",
  ];
  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
