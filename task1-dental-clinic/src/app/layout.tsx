import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";

import { Analytics } from "@/components/Analytics";
import { clinic, siteUrl } from "@/data/clinic";

import "./globals.css";

// Fonts are self-hosted with next/font/local: no request to Google at runtime
// or build time, no layout shift (next/font adds a size-adjusted fallback).
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const fraunces = localFont({
  src: "./fonts/Fraunces-Variable.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});

const title = "Dentist in Kothrud, Pune | Dr. Nilanjana's Dental Care";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: clinic.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: clinic.name,
    title,
    description: clinic.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Nilanjana's Dental Care – gentle, modern dentistry in Kothrud, Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: clinic.description,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e5d69",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
