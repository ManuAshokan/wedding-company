import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { site } from "@/lib/content";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const socialTitle = `${site.name} — ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: socialTitle,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "wedding photographer",
    "wedding film",
    "Santa Ynez wedding photographer",
    "California wedding photography",
    "destination wedding photographer",
    "documentary wedding photography",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: socialTitle,
    description: site.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Vesper & Vine — wedding photography and film",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: site.description,
    images: ["/og.jpg"],
  },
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
  category: "wedding photography",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#100e0c" },
  ],
};

const bootScript = `(function(){try{var k="vesper-theme";var s=localStorage.getItem(k);var t=(s==="dusk"||s==="dawn")?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dusk":"dawn");document.documentElement.dataset.theme=t;document.documentElement.classList.add("js");}catch(e){document.documentElement.dataset.theme="dawn";document.documentElement.classList.add("js");}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-[0.66rem] font-medium uppercase tracking-[0.18em] text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <div className="grain" aria-hidden="true" />
        </SmoothScroll>
      </body>
    </html>
  );
}
