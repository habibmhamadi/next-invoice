import type { Metadata, Viewport } from "next";
import { Outfit, Crimson_Pro, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Invoice Generator - Create Professional Invoices Instantly",
  description:
    "Free online invoice generator. Create beautiful, professional invoices in seconds. No signup required. Download as PDF. 100% private - all data stays in your browser.",
  keywords: [
    "invoice generator",
    "free invoice",
    "pdf invoice",
    "invoice template",
    "online invoice",
    "invoice maker",
  ],
  authors: [{ name: "Invoice Generator" }],
  openGraph: {
    title: "Invoice Generator - Create Professional Invoices Instantly",
    description:
      "Free online invoice generator. Create beautiful, professional invoices in seconds.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f59e0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${crimsonPro.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
