import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-[#476a60] hover:underline motion-reduce:transition-none",
        className,
      )}
    >
      {children}
      {isExternal ? (
        <span className="sr-only">(opens in new tab)</span>
      ) : null}
    </a>
  );
}
