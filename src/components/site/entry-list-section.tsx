import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import { BrandIcon, type BrandIconName } from "@/components/site/brand-icon";
import { ExternalLink } from "@/components/site/external-link";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";

type EntryLink = { label: string; href: string };

type Entry = {
  title: string;
  description?: string;
  tags: readonly string[];
  meta: readonly string[];
  href?: string;
  logo?: BrandIconName;
  links?: readonly EntryLink[];
};

export function EntryListSection({
  id,
  eyebrow,
  title,
  icon,
  entries,
  tagStyle = "secondary",
}: {
  id: string;
  eyebrow: string;
  title: string;
  icon: LucideIcon;
  entries: readonly Entry[];
  tagStyle?: "secondary" | "outline";
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-28 md:scroll-mt-20"
    >
      <SectionHeading
        id={headingId}
        eyebrow={eyebrow}
        title={title}
        icon={icon}
      />
      <div className="mt-8 divide-y divide-border">
        {entries.map((entry) => {
          const [date, ...secondaryMeta] = entry.meta;
          const titleContent = (
            <>
              {entry.logo ? (
                <BrandIcon name={entry.logo} className="size-5" />
              ) : null}
              {entry.title}
            </>
          );

          return (
            <article key={entry.title} className="py-6">
              <div className="mb-3 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                {date ? <p>{date}</p> : null}
                {secondaryMeta.length > 0 ? (
                  <p className="sm:shrink-0 sm:text-right">
                    {secondaryMeta.join(" · ")}
                  </p>
                ) : null}
              </div>
              <h3 className="flex flex-wrap items-center gap-2 text-xl font-semibold tracking-normal">
                {entry.href ? (
                  entry.href.startsWith("http") ? (
                    <ExternalLink
                      href={entry.href}
                      className="gap-2 text-xl font-semibold tracking-normal"
                    >
                      {titleContent}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </ExternalLink>
                  ) : (
                    <a
                      href={entry.href}
                      className="group inline-flex items-center gap-2 underline-offset-4 hover:text-[#476a60] hover:underline motion-reduce:transition-none"
                    >
                      {titleContent}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </a>
                  )
                ) : (
                  titleContent
                )}
              </h3>
              {entry.description ? (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {entry.description}
                </p>
              ) : null}
              {entry.tags.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <li key={tag}>
                      <Badge
                        variant={tagStyle}
                        className={
                          tagStyle === "outline"
                            ? "rounded-md border-[#d7dedb]"
                            : "rounded-md bg-secondary/80"
                        }
                      >
                        {tag}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : null}
              {entry.links && entry.links.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                  {entry.links.map((link) => (
                    <li key={link.href}>
                      <ExternalLink href={link.href} className="min-h-6 py-0.5">
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
