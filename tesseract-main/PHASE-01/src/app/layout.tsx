import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

/**
 * Canonical site origin used to resolve absolute URLs in social metadata
 * (Open Graph / Twitter card images must be absolute URLs).
 *
 * Local development & preview: http://localhost:3000
 * Production:                 PENDING — set NEXT_PUBLIC_APP_URL once the live
 *                             domain is confirmed. No production URL is invented.
 *                             (See PHASE-01/.env.example)
 */
const siteOrigin = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "TESRACT | Clipping Campaign Platform",
  description:
    "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.",
  applicationName: "TESRACT",
  openGraph: {
    type: "website",
    siteName: "TESRACT",
    title: "TESRACT | Clipping Campaign Platform",
    description:
      "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.",
    images: [
      {
        url: "/landing/og-tesract.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "TESRACT — Clipping Campaign Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TESRACT | Clipping Campaign Platform",
    description:
      "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.",
    images: ["/landing/og-tesract.png"],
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
      className={`light ${geist.variable} ${geistMono.variable} ${dmMono.variable}`}
    >
      <body className="bg-interface-surface-canvas text-text-default min-h-dvh font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
