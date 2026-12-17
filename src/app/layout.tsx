import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./design.css";
import "./responsive.css";
import "./guides.css";

const geist = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
  display: "swap",
});
const barlow = localFont({
  src: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2",
  weight: "800",
  variable: "--font-barlow",
  display: "swap",
});

const adsenseClient = "ca-pub-9766125201390520";

export const metadata: Metadata = {
  other: { "google-adsense-account": adsenseClient },
  metadataBase: new URL("https://canesnutritioncalculator.us"),
  title: "Cane’s Nutrition Calculator | Calories, Macros & Allergens",
  description:
    "Calculate your Raising Cane’s meal, compare orders and check ingredient warnings.",
  icons: { apple: "/site-logo.png" },
  openGraph: {
    siteName: "Cane’s Calc",
    locale: "en_US",
    type: "website",
    images: ["/food/box.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-US"
      className={geist.variable + " " + barlow.variable + " antialiased"}
    >
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
