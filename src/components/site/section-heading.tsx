import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  eyebrow,
  title,
  icon: Icon,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#476a60]">
            {Icon ? <Icon aria-hidden="true" className="size-3.5" /> : null}
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className={cn(
            "text-2xl font-semibold tracking-normal text-foreground",
            eyebrow && "mt-2",
          )}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
