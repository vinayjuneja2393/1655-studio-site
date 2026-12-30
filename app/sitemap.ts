import type { MetadataRoute } from "next";
import { POSTS } from "./blog-data";
import { GUIDES, GUIDES_CHECKED, guideHref } from "./guides-data";
import { INDUSTRIES } from "./industries-data";
import { LABS, SITE_URL } from "./links";
import { PRIVACY_UPDATED } from "./privacy-data";
import { SERVICES } from "./services-data";
import { SITE_TOOLS, TOOLS_PAGE } from "./tools-data";

// The day the words or links on these pages last really changed. Move it by hand, and only then:
// stamping every page with the build time tells crawlers nothing true.
const PAGES_UPDATED = new Date("2026-12-30");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: PAGES_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/industries`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    ...INDUSTRIES.map((x) => ({
      url: `${SITE_URL}${x.path}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...SERVICES.map((sv) => ({
      url: `${SITE_URL}/services/${sv.slug}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/guides`, changeFrequency: "monthly", priority: 0.7 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}${guideHref(g.slug)}`,
      lastModified: new Date(GUIDES_CHECKED),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...[TOOLS_PAGE, ...SITE_TOOLS].map(({ path }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/check`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/labs`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date(PRIVACY_UPDATED), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/llms-full.txt`, changeFrequency: "monthly", priority: 0.3 },
    ...LABS.map((lab) => ({
      url: `${SITE_URL}/labs/${lab.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
