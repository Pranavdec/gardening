import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/data";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: `${SITE.name} | We Plant. You Enjoy.`,
  description:
    "Dr. Kasula's smart, sustainable gardening services in Purnea, Bihar. Terrace gardening, plant care, urban farming, and more.",
  keywords: [
    "gardening",
    "terrace garden",
    "Purnea",
    "Bihar",
    "plant care",
    "urban farming",
  ],
  openGraph: {
    title: SITE.name,
    description: "We Plant. You Enjoy. — Smart. Sustainable.",
    url: `https://${SITE.domain}`,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
