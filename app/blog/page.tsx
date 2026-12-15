import type { Metadata } from "next";
import Site from "../site";
import { BlogIndex } from "../studio";

export const metadata: Metadata = {
  title: "Blog: sales pages, offers and selling without DMs",
  description: "Short, practical posts on pages, offers and getting paid without living in your DMs. By Vinay Juneja of 1655 Studio.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  return (
    <Site page="inner">
      <BlogIndex />
    </Site>
  );
}
