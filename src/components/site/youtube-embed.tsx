"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

// Shows the thumbnail until clicked, so YouTube's player (~1 MB of script)
// only loads for visitors who actually play the video.
export function YouTubeEmbed({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    // enablejsapi lets GA4's enhanced measurement record video start,
    // progress and completion events.
    const params = new URLSearchParams({
      autoplay: "1",
      enablejsapi: "1",
      rel: "0",
      origin: window.location.origin,
    });
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?${params}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-lg bg-[#1d2b27] focus-visible:outline-offset-4"
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 768px) 480px, 100vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
      />
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-2 pr-3.5 text-sm font-medium text-[#1d2b27] shadow-md transition-transform group-hover:scale-105 motion-reduce:transition-none">
        <span className="flex size-6 items-center justify-center rounded-full bg-[#476a60] text-white">
          <Play aria-hidden="true" className="ml-px size-3 fill-current" />
        </span>
        Watch here
      </span>
      <span className="sr-only">Play video: {title}</span>
    </button>
  );
}
