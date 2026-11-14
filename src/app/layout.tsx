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
  title: portfolio.name,
  description:
    "Software engineer focused on secure cloud networking, Envoy Proxy, distributed systems, and network security.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: portfolio.name,
    description:
      "Software engineer focused on secure cloud networking, Envoy Proxy, distributed systems, and network security.",
    url: portfolio.siteUrl,
    siteName: portfolio.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: portfolio.name,
    description:
      "Software engineer focused on secure cloud networking, Envoy Proxy, distributed systems, and network security.",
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
