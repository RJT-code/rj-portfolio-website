import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { DotPortrait } from "@/components/intro/dot-portrait";
import { introBootstrap } from "@/components/intro/intro-bootstrap";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteMotion } from "@/components/ui/site-motion";
import { profileLocation } from "@/data/profile";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

const title = "RJ B. Tolibas | UI/UX Designer & Full-Stack Developer";
const description =
  `Portfolio of RJ B. Tolibas, a UI/UX designer and full-stack developer based in ${profileLocation}, building responsive websites and web applications.`;

const metadataBase = new URL("https://rjtolibas.com");
const introFlag = process.env.RJ_DOT_PORTRAIT_INTRO;
const showDotPortrait = introFlag === "1" || (introFlag !== "0" && process.env.NODE_ENV === "development");

export const metadata: Metadata = {
  metadataBase,
  title: { default: title, template: "%s | RJ B. Tolibas" },
  description,
  alternates: {
    canonical: "/",
  },
  applicationName: "RJ B. Tolibas Portfolio",
  authors: [{ name: "RJ B. Tolibas" }],
  creator: "RJ B. Tolibas",
  category: "portfolio",
  keywords: [
    "RJ B. Tolibas",
    "web designer",
    "frontend developer",
    "full-stack web development",
    "UI/UX design",
    "responsive web design",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_US",
    title,
    description,
    siteName: "RJ B. Tolibas Portfolio",
    images: [
      {
        url: "/images/projects/velora-coffee.webp",
        width: 1448,
        height: 1086,
        alt: "Velora Coffee and Provisions responsive website design by RJ B. Tolibas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/projects/velora-coffee.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning={showDotPortrait}
    >
      {showDotPortrait && (
        <head>
          <script id="dot-portrait-bootstrap" dangerouslySetInnerHTML={{ __html: introBootstrap }} />
        </head>
      )}
      <body className="min-h-full">
        {showDotPortrait && <DotPortrait />}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <SiteMotion />
      </body>
    </html>
  );
}
