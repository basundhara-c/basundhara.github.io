"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { ScrollArea } from "@/components/ui/scroll-area";

export type WritingCard = {
  href: string;
  series: string;
  part: string;
  title: string;
  summary: string;
  imageUrl?: string;
  date: string;
  publisher: string;
  author?: string;
  coauthoredWith?: string;
};

// Scroll-snap carousel on a native scroll container: swipe and trackpad work without JS,
// and the arrow buttons are a progressive enhancement.
export function WritingCarousel({
  label,
  cards,
}: {
  label: string;
  cards: readonly WritingCard[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    );
  }, []);

  useEffect(() => {
    updateButtons();
    window.addEventListener("resize", updateButtons);
    return () => window.removeEventListener("resize", updateButtons);
  }, [updateButtons]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollBy({
      left: direction * (card.clientWidth + 16),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canScrollPrev}
          aria-label="Previous posts"
          className="inline-flex size-9 items-center justify-center rounded-full border border-[#d7dedb] bg-card text-foreground transition-colors hover:bg-[#f5faf7] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canScrollNext}
          aria-label="Next posts"
          className="inline-flex size-9 items-center justify-center rounded-full border border-[#d7dedb] bg-card text-foreground transition-colors hover:bg-[#f5faf7] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      <ScrollArea
        orientation="horizontal"
        viewportRef={trackRef}
        onViewportScroll={updateButtons}
        className="-mx-5 md:mx-0"
        viewportClassName="snap-x snap-mandatory scroll-px-5 md:scroll-px-0"
      >
      <ul className="flex gap-4 px-5 pb-4 md:px-0">
        {cards.map((card, index) => (
          <li
            key={card.href}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${cards.length}`}
            className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
          >
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#d7dedb] bg-card transition-shadow hover:shadow-md motion-reduce:transition-none"
            >
              {card.imageUrl ? (
                <div className="relative aspect-[1.91/1] overflow-hidden bg-[#2a1846]">
                  <Image
                    src={card.imageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 85vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#1d2b27] shadow-sm">
                    {card.part}
                  </span>
                </div>
              ) : (
                <div className="relative flex aspect-[1.91/1] flex-col justify-between overflow-hidden bg-[#476a60] p-5 text-[#f7faf8]">
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10"
                  />
                  <span className="relative text-xs font-medium uppercase tracking-[0.16em] text-[#d9e7e1]">
                    {card.publisher}
                  </span>
                  <span className="relative text-4xl font-semibold">
                    {card.part}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-xs text-muted-foreground">
                  {card.date} · {card.publisher}
                </p>
                <h4 className="text-base font-semibold leading-snug text-foreground group-hover:text-[#476a60]">
                  {card.title}
                </h4>
                <p className="text-sm leading-6 text-muted-foreground">
                  {card.summary}
                </p>
                <p className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm">
                  <span className="text-muted-foreground">
                    {card.coauthoredWith
                      ? `With ${card.coauthoredWith}`
                      : card.author
                        ? `By ${card.author}`
                        : null}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    Read
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">(opens in new tab)</span>
                  </span>
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
      </ScrollArea>
    </div>
  );
}
