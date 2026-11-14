import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import {
  GoogleTagManagerNoScript,
  GoogleTagManagerScript,
} from "@/components/site/google-tag-manager";
import { portfolio } from "@/lib/portfolio-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: `${portfolio.name}: ${portfolio.jobTitle}, Envoy Proxy and Cloud Networking`,
  description: portfolio.description,
  authors: [{ name: portfolio.name, url: portfolio.siteUrl }],
  creator: portfolio.name,
  keywords: [
    portfolio.name,
    "Envoy Proxy",
    "Envoy reverse tunnels",
    "Envoy dynamic modules",
    "cloud networking",
    "distributed systems",
    "Databricks",
  ],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
  },
  // favicon.ico is the fallback for browsers without SVG favicon support.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: portfolio.name,
    description: portfolio.description,
    url: portfolio.siteUrl,
    siteName: portfolio.name,
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.name,
    description: portfolio.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <GoogleTagManagerNoScript />
        {children}
        <GoogleTagManagerScript />
      </body>
    </html>
  );
}
