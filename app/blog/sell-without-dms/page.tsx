import { pageMeta } from "../../page-meta";
import { POSTS } from "../../blog-data";
import { JsonLd, postGraph } from "../../schema";
import Site from "../../site";
import { PostPage } from "../../studio";

const post = POSTS.find((p) => p.slug === "sell-without-dms")!;

export const metadata = pageMeta("/blog/sell-without-dms", post.title, post.description, post.date);

export default function Page() {
  return (
    <>
      <JsonLd data={postGraph(post)} />
      <Site page="inner">
        <PostPage slug="sell-without-dms" />
      </Site>
    </>
  );
}
