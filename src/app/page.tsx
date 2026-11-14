import { GraduationCap, Mic } from "lucide-react";

import { ContactSection } from "@/components/site/contact-section";
import { EntryListSection } from "@/components/site/entry-list-section";
import { HeroSection } from "@/components/site/hero-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StructuredData } from "@/components/site/structured-data";
import { TimelineSection } from "@/components/site/timeline-section";
import { Separator } from "@/components/ui/separator";
import {
  portfolio,
  type ExternalWriting,
  type Publication,
  type Talk,
} from "@/lib/portfolio-data";

export default function Home() {
  const talkAndWritingEntries = [
    ...portfolio.talks.map((talk: Talk) => ({
      publishedAt: talk.publishedAt,
      entry: {
        title: talk.title,
        description: talk.description,
        tags: talk.tags,
        meta: ["Talk", talk.date, talk.event],
        links: [
          ...(talk.videoUrl ? [{ label: "Video", href: talk.videoUrl }] : []),
          { label: "Event page", href: talk.eventUrl },
        ],
      },
    })),
    ...portfolio.externalWriting.map((item: ExternalWriting) => ({
      publishedAt: item.publishedAt,
      entry: {
        title: item.title,
        description: item.summary,
        tags: item.tags,
        meta: ["Writing", item.date, item.publisher],
        links: item.links.map((link) => ({
          label: link.coauthoredWith
            ? `${link.label} (co-authored with ${link.coauthoredWith})`
            : link.label,
          href: link.href,
        })),
      },
    })),
  ]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(({ entry }) => entry);

  const publicationEntries = portfolio.publications.map(
    (publication: Publication) => ({
      title: publication.title,
      description: [publication.summary, publication.authors]
        .filter(Boolean)
        .join(" "),
      tags: publication.tags,
      meta: [publication.year, publication.venue],
      links: publication.links,
    }),
  );

  return (
    <>
      <StructuredData />
      <SiteHeader />

      <main id="main" className="flex-1 bg-background text-foreground">
        <div id="top" className="mx-auto w-full max-w-5xl px-5 py-12 md:px-8">
          <HeroSection />

          <Separator className="my-12" />

          <TimelineSection />

          <Separator className="my-12" />

          <EntryListSection
            id="talks-writing"
            eyebrow="Talks & writing"
            title="Talks and writing."
            icon={Mic}
            entries={talkAndWritingEntries}
            tagStyle="outline"
          />

          <Separator className="my-12" />

          <EntryListSection
            id="publications"
            eyebrow="Publications"
            title="Peer-reviewed research in distributed systems and networking."
            icon={GraduationCap}
            entries={publicationEntries}
            tagStyle="outline"
          />

          <Separator className="my-12" />

          <ContactSection />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
