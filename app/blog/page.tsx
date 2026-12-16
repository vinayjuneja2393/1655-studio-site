import type { Metadata } from "next";
import { SITE_URL } from "../links";
import { pageMeta } from "../meta";
import Site from "../site";
import { BlogIndex } from "../studio";

const meta = pageMeta({
  title: "Blog: sales pages, offers and selling without DMs",
  description: "Short, practical posts on pages, offers and getting paid without living in your DMs. By Vinay Juneja of 1655 Studio.",
  path: "/blog",
});

export const metadata: Metadata = {
  ...meta,
  alternates: { canonical: "/blog", types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` } },
};

export default function BlogPage() {
  return (
    <Site page="inner">
      <BlogIndex />
    </Site>
  );
}
