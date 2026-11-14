import { GraduationCap } from "lucide-react";

import { ContactSection } from "@/components/site/contact-section";
import { EntryListSection } from "@/components/site/entry-list-section";
import { HeroSection } from "@/components/site/hero-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StructuredData } from "@/components/site/structured-data";
import { TalksWritingSection } from "@/components/site/talks-writing-section";
import { TimelineSection } from "@/components/site/timeline-section";
import { Separator } from "@/components/ui/separator";
import { portfolio, type Publication } from "@/lib/portfolio-data";

export default function Home() {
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

          <TalksWritingSection />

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
