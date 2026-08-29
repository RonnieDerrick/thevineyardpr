import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vineyard PR Firm | Growing Brands With Purpose",
  description:
    "Vineyard PR Firm is a Kenya-based boutique public relations and digital reputation agency helping SMEs, founders, and public-facing professionals build trust, manage reputation, and grow sustainably.",
  icons: {
    icon: "/VineyardPR%20Logo.png",
    shortcut: "/VineyardPR%20Logo.png",
    apple: "/VineyardPR%20Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-white text-black antialiased">{children}</body>
    </html>
  );
}