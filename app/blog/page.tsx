import { pageMeta } from "../page-meta";
import Site from "../site";
import { BlogIndex } from "../studio";

export const metadata = pageMeta("/blog", "Sales page guides", "Practical guides by Vinay Juneja on choosing a bio link, writing the first screen of a sales page and moving common sales questions out of your DMs.");

export default function BlogPage() {
  return (
    <Site page="inner">
      <BlogIndex />
    </Site>
  );
}
