import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "TradeVerse — World's Leading B2B Import-Export Marketplace",
    template: "%s | TradeVerse",
  },
  description:
    "Connect with verified suppliers from 190+ countries. Source quality products, get competitive quotes, and grow your global trade business on TradeVerse.",
  keywords: [
    "B2B marketplace",
    "import export",
    "wholesale suppliers",
    "manufacturers",
    "global trade",
    "trade platform",
    "sourcing",
    "verified suppliers",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tradeverse.com",
    siteName: "TradeVerse",
    title: "TradeVerse — World's Leading B2B Import-Export Marketplace",
    description:
      "Connect with 150,000+ verified suppliers from 190+ countries. Source quality products at competitive prices.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TradeVerse — B2B Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TradeVerse — B2B Import-Export Marketplace",
    description:
      "Connect with verified suppliers from 190+ countries. Source quality products globally.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#2563EB" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
