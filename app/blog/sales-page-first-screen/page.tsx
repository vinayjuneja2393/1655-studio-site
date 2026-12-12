import { pageMeta } from "../../page-meta";
import { POSTS } from "../../blog-data";
import { JsonLd, postGraph } from "../../schema";
import Site from "../../site";
import { PostPage } from "../../studio";

const post = POSTS.find((p) => p.slug === "sales-page-first-screen")!;

export const metadata = pageMeta("/blog/sales-page-first-screen", post.title, post.description, post.date);

export default function Page() {
  return (
    <>
      <JsonLd data={postGraph(post)} />
      <Site page="inner">
        <PostPage slug="sales-page-first-screen" />
      </Site>
    </>
  );
}
