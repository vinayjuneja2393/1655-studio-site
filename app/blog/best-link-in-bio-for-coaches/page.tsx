import { POSTS } from "../../blog-data";
import { postMeta } from "../../meta";
import { JsonLd, postGraph } from "../../schema";
import Site from "../../site";
import { PostPage } from "../../studio";

const post = POSTS.find((p) => p.slug === "best-link-in-bio-for-coaches")!;

export const metadata = postMeta(post);

export default function Page() {
  return (
    <>
      <JsonLd data={postGraph(post)} />
      <Site page="inner">
        <PostPage slug="best-link-in-bio-for-coaches" />
      </Site>
    </>
  );
}
