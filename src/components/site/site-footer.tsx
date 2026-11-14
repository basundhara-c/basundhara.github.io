import { BrandIcon } from "@/components/site/brand-icon";
import { portfolio } from "@/lib/portfolio-data";

// One grid so each left/right pair shares a row and stays vertically centered:
// row 1 is name and social icons, row 2 is tagline and machine-readable links.
export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-y-3 px-5 py-10 text-sm text-muted-foreground md:grid-cols-[1fr_auto] md:items-center md:gap-x-8 md:gap-y-2 md:px-8">
        <p className="font-medium text-foreground">{portfolio.name}</p>

        <p className="md:col-start-1 md:row-start-2">{portfolio.footerNote}</p>

        <ul className="-ml-2 mt-3 flex flex-wrap items-center gap-1 md:col-start-2 md:row-start-1 md:-mr-2 md:ml-0 md:mt-0 md:justify-self-end">
          {portfolio.profileLinks.map((link) => {
            const opensNewTab = link.kind !== "email";
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(opensNewTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={
                    opensNewTab ? `${link.label} (opens in new tab)` : link.label
                  }
                  title={link.label}
                  className="inline-flex size-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-[#f5faf7] motion-reduce:transition-none"
                >
                  <BrandIcon name={link.kind} className="size-4" />
                </a>
              </li>
            );
          })}
        </ul>

        <ul className="flex items-center gap-4 md:col-start-2 md:row-start-2 md:justify-self-end">
          {portfolio.machineReadableLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-sm underline-offset-4 transition-colors hover:text-foreground hover:underline motion-reduce:transition-none"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
