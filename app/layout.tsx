import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, X_HANDLE, X_URL } from "./links";
import { JsonLd, siteGraph } from "./schema";

const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "1655 Studio · Offer, home base and checkout for creators, coaches and consultants",
    template: "%s · 1655 Studio",
  },
  description:
    "1655 writes the offer, builds the home base and wires up checkout and emails for creators, coaches and consultants who already sell a named offer.",
  applicationName: "1655 Studio",
  authors: [{ name: "Vinay Juneja", url: X_URL }],
  creator: "Vinay Juneja",
  openGraph: {
    title: "1655 Studio",
    description: "Your content sells. Your page should too. 1655 builds the path from your post to your checkout.",
    url: SITE_URL,
    siteName: "1655 Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: X_HANDLE,
    site: X_HANDLE,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={siteGraph} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
