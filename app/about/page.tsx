import { pageMeta } from "../meta";
import { JsonLd, aboutGraph } from "../schema";
import Site from "../site";
import { AboutMain } from "../studio";

export const metadata = pageMeta({
  title: "About Vinay Juneja",
  description:
    "Vinay Juneja runs 1655 Studio, a one-person studio in India that writes and builds sales pages and websites for creators, coaches and consultants.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutGraph} />
      <Site page="inner">
        <AboutMain />
      </Site>
    </>
  );
}
