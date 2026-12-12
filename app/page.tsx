import { pageMeta, studioDescription } from "./page-meta";
import { JsonLd, faqGraph } from "./schema";
import Site from "./site";

export const metadata = pageMeta("/", "Sales pages for creators, coaches and consultants", studioDescription);

export default function Home() {
  return (
    <>
      <JsonLd data={faqGraph} />
      <Site />
    </>
  );
}
