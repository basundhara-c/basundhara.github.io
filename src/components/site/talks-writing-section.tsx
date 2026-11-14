import { ArrowUpRight } from "lucide-react";

import { ExternalLink } from "@/components/site/external-link";
import { SectionHeading } from "@/components/site/section-heading";
import {
  WritingCarousel,
  type WritingCard,
} from "@/components/site/writing-carousel";
import { YouTubeEmbed } from "@/components/site/youtube-embed";
import { Badge } from "@/components/ui/badge";
import { portfolio, type Talk } from "@/lib/portfolio-data";

const SECTION_ID = "talks-writing";

function TalkCard({ talk }: { talk: Talk }) {
  return (
    <article
      className={
        talk.youtubeId
          ? "flex flex-col gap-4"
          : "flex flex-col gap-4 rounded-lg border border-[#d7dedb] bg-card p-4 md:flex-row md:gap-6"
      }
    >
      {talk.youtubeId ? (
        <YouTubeEmbed videoId={talk.youtubeId} title={talk.title} />
      ) : (
        <div className="flex aspect-video shrink-0 flex-col justify-between rounded-md bg-[#476a60] p-5 text-[#f7faf8] md:aspect-auto md:w-64">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#d9e7e1]">
            Latest talk
          </span>
          <span className="text-sm leading-6 text-[#e8f1ed]">
            Recording coming soon
          </span>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted-foreground">
          {talk.date} · {talk.event}
        </p>
        <h4 className="text-lg font-semibold leading-snug">{talk.title}</h4>
        <p className="text-sm leading-6 text-muted-foreground">
          {talk.description}
        </p>
        <ul className="mt-1 flex flex-wrap gap-2">
          {talk.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline" className="rounded-md border-[#d7dedb]">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
        <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
          {talk.videoUrl ? (
            <li>
              <ExternalLink href={talk.videoUrl} className="min-h-6 py-0.5">
                Watch on YouTube
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </ExternalLink>
            </li>
          ) : null}
          <li>
            <ExternalLink href={talk.eventUrl} className="min-h-6 py-0.5">
              Event page
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </ExternalLink>
          </li>
        </ul>
      </div>
    </article>
  );
}

export function TalksWritingSection() {
  const headingId = `${SECTION_ID}-heading`;
  const talks: Talk[] = [...portfolio.talks].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  // Recordings get the large inline players; talks without one stay compact.
  const talksWithVideo = talks.filter((talk) => talk.youtubeId);
  const talksWithoutVideo = talks.filter((talk) => !talk.youtubeId);

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={headingId}
      className="scroll-mt-28 md:scroll-mt-20"
    >
      <SectionHeading
        id={headingId}
        title="Talks and writing."
      />

      <h3 className="mt-8 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
        Talks
      </h3>
      <div className="mt-5 flex flex-col gap-10">
        {talksWithoutVideo.map((talk) => (
          <TalkCard key={talk.title} talk={talk} />
        ))}
        <div className="grid gap-10 md:grid-cols-2">
          {talksWithVideo.map((talk) => (
            <TalkCard key={talk.title} talk={talk} />
          ))}
        </div>
      </div>

      {portfolio.externalWriting.map((series) => {
        const cards: WritingCard[] = series.links.map((link) => {
          const [part, ...rest] = link.label.split(": ");
          return {
            href: link.href,
            series: series.title,
            part,
            title: rest.join(": ") || link.label,
            summary: link.summary,
            imageUrl: "imageUrl" in link ? link.imageUrl : undefined,
            date: link.date,
            publisher: series.publisher,
            author: "author" in link ? link.author : undefined,
            coauthoredWith:
              "coauthoredWith" in link ? link.coauthoredWith : undefined,
          };
        });
        return (
          <div key={series.title} className="mt-14">
            <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Writing
            </h3>
            <p className="mt-2 text-lg font-semibold">{series.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {series.summary}
            </p>
            <div className="mt-2">
              <WritingCarousel label={series.title} cards={cards} />
            </div>
          </div>
        );
      })}
    </section>
  );
}
