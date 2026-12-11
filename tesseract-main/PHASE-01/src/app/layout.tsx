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

export const metadata: Metadata = {
  title: "TESSARACT | Clipping Campaign Platform",
  description:
    "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.",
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
