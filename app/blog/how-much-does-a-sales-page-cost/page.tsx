import type { Metadata } from "next";
import { POSTS } from "../../blog-data";
import { JsonLd, postGraph } from "../../schema";
import Site from "../../site";
import { PostPage } from "../../studio";

const post = POSTS.find((p) => p.slug === "how-much-does-a-sales-page-cost")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  alternates: { canonical: "/blog/how-much-does-a-sales-page-cost" },
  openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, modifiedTime: post.updated },
};

export default function Page() {
  return (
    <>
      <JsonLd data={postGraph(post)} />
      <Site page="inner">
        <PostPage slug="how-much-does-a-sales-page-cost" />
      </Site>
    </>
  );
}
