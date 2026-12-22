import type { Metadata } from "next";
import type { Post } from "./blog-data";
import type { Service } from "./services-data";
import { SITE_URL } from "./links";

const SITE_NAME = "1655 Studio";

/** Share card for a post or a service, drawn by app/og/[slug]. */
export const cardUrl = (slug: string) => `${SITE_URL}/og/${slug}`;

/**
 * Metadata for one page. Next replaces the whole openGraph object instead of merging it, so a page that sets
 * only a title loses the image. Every field a share card needs is written here for that reason.
 */
export function pageMeta(page: { title: string; description: string; path: string; card?: string; post?: Post }): Metadata {
  const { title, description, path, card, post } = page;
  const images = [{ url: card ? cardUrl(card) : `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: title }];
  const base = { title, description, url: path, siteName: SITE_NAME, locale: "en_US", images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: post
      ? { ...base, type: "article", publishedTime: post.date, modifiedTime: post.updated ?? post.date, authors: [`${SITE_URL}/about`] }
      : { ...base, type: "website" },
  };
}

export const postMeta = (post: Post) =>
  pageMeta({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, card: post.slug, post });

export const serviceMeta = (sv: Service) =>
  pageMeta({ title: sv.seoTitle, description: sv.seoDescription, path: `/services/${sv.slug}`, card: sv.slug });
