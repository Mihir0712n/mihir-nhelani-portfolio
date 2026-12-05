import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { portfolioConfig } from "@/config/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.brand.siteUrl),
  title: {
    default: portfolioConfig.seo.title,
    template: `%s | ${portfolioConfig.brand.name}`,
  },
  description: portfolioConfig.seo.description,
  keywords: portfolioConfig.seo.keywords,
  authors: [{ name: portfolioConfig.brand.name }],
  creator: portfolioConfig.brand.name,
  openGraph: {
    type: "website",
    locale: portfolioConfig.seo.ogLocale,
    url: portfolioConfig.brand.siteUrl,
    siteName: portfolioConfig.brand.name,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    images: [
      {
        url: portfolioConfig.hero.profileImage.src,
        width: 1024,
        height: 597,
        alt: portfolioConfig.hero.profileImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    images: [portfolioConfig.hero.profileImage.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioConfig.brand.name,
    jobTitle: portfolioConfig.brand.role,
    url: portfolioConfig.brand.siteUrl,
    email: `mailto:${portfolioConfig.contact.email}`,
    sameAs: [portfolioConfig.contact.linkedinUrl],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-ink focus:bg-canvas focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-ink"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
