import Link from "next/link";

import { portfolio } from "@/lib/portfolio-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-3 md:h-14 md:flex-row md:items-center md:justify-between md:gap-0 md:px-8 md:py-0"
      >
        <Link
          href="/"
          className="w-fit rounded-sm text-sm font-semibold tracking-normal"
        >
          {portfolio.name}
        </Link>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground md:gap-5">
          {portfolio.navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block rounded-sm py-0.5 transition-colors hover:text-foreground motion-reduce:transition-none"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
