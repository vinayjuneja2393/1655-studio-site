import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { Clarity } from "./clarity";
import "./globals.css";
import { PLANS, money } from "./home-data";
import { SITE_URL, X_HANDLE, X_URL } from "./links";
import { JsonLd, siteGraph } from "./schema";

// One family for everything: wide and heavy for headlines, normal width for text.
const display = Mona_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sales pages and websites for coaches, creators and consultants · 1655 Studio",
    template: "%s · 1655 Studio",
  },
  description:
    `Vinay Juneja writes and builds sales pages and websites for creators, coaches and consultants, with checkout and emails set up. From ${money(PLANS[0].founder)}.`,
  applicationName: "1655 Studio",
  authors: [{ name: "Vinay Juneja", url: X_URL }],
  creator: "Vinay Juneja",
  // Google Search Console checks for this tag from time to time. Removing it loses access.
  verification: {
    google: "vZHHWh1z9iDW7Aqe4x5OCEyu5FpBO6zGLLrvfChaWvI",
    other: { "business-profile-verification": "EgrqLqLDQlupScxQOBe2SFz4MzJ9no0lyAf2bsQOBy8" }, // ChatGPT Business Hub
  },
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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  colorScheme: "dark light",
};

// Runs before first paint: a saved choice wins, otherwise the device setting. Avoids a flash of the wrong theme.
// Also marks a visit that has already seen the intro, so it plays once per session, not on every page load.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.dataset.theme=t}catch(e){d.dataset.theme="dark"}try{if(sessionStorage.getItem("intro")==="1")d.dataset.introSeen="1";else if(location.pathname==="/")sessionStorage.setItem("intro","1")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={display.variable}
      data-preview={process.env.VERCEL_ENV === "preview" ? "true" : undefined}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <JsonLd data={siteGraph} />
        {children}
        <Analytics />
        <Clarity />
      </body>
    </html>
  );
}
