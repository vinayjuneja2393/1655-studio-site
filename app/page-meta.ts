import type { Metadata } from "next";
import { X_HANDLE } from "./links";

export const studioDescription =
  "1655 Studio builds sales pages, checkout and follow-up emails for creators, coaches and consultants. Give buyers a way to book or pay from your bio.";

export function pageMeta(path: string, title: string, description: string, date?: string): Metadata {
  const full = path === "/" ? `1655 Studio · ${title}` : `${title} · 1655 Studio`;
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: path,
      ...(path === "/blog" && { types: { "application/rss+xml": "/blog/rss.xml" } }),
    },
    openGraph: {
      title: full,
      description,
      siteName: "1655 Studio",
      url: path,
      locale: "en_US",
      ...(date ? { type: "article", publishedTime: date } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: full, description, creator: X_HANDLE, site: X_HANDLE },
  };
}
