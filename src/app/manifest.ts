import type { MetadataRoute } from "next";

import { portfolio } from "@/lib/portfolio-data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: portfolio.name,
    short_name: "Basundhara",
    start_url: "/",
    display: "browser",
    background_color: "#f7faf8",
    theme_color: "#476a60",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
