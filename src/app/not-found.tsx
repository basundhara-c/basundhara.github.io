import Link from "next/link";

import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-4 px-5 py-24 md:px-8"
      >
        <p className="text-sm text-muted-foreground">404</p>
        <h1 className="text-2xl font-semibold">This page doesn&apos;t exist.</h1>
        <p className="text-muted-foreground">
          It may have moved. The talks, writing and publications are all on the
          home page.
        </p>
        <Link
          href="/"
          className="rounded-sm font-medium underline underline-offset-4"
        >
          Go to the home page
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
