import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "Atlas Lingua Academy – Master Languages, Master Opportunities",
  description: "Professional language training for adults and organizations in Rabat, Morocco. Master English, French, and Spanish with our expert instructors.",
  keywords: "language academy, English courses, French courses, Spanish courses, Rabat, Morocco, professional training, language learning",
  authors: [{ name: "Atlas Lingua Academy" }],
  creator: "Atlas Lingua Academy",
  publisher: "Atlas Lingua Academy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://atlaslingua.ma'),
  alternates: {
    canonical: '/',
    languages: {
      'en': '/en',
      'fr': '/fr',
    },
  },
  openGraph: {
    title: "Atlas Lingua Academy – Master Languages, Master Opportunities",
    description: "Professional language training for adults and organizations in Rabat, Morocco.",
    url: 'https://atlaslingua.ma',
    siteName: 'Atlas Lingua Academy',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Atlas Lingua Academy - Language Learning',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Atlas Lingua Academy – Master Languages, Master Opportunities",
    description: "Professional language training for adults and organizations in Rabat, Morocco.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
