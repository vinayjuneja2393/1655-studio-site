import { pageMeta } from "../meta";
import Site from "../site";
import { IndustriesIndex } from "../studio";

export const metadata = pageMeta({
  title: "Websites for coaches, therapists, consultants and more",
  description:
    "Websites for coaches, course creators, consultants, therapists, speakers and authors. Same prices for everyone, different pages for each.",
  path: "/industries",
});

export default function Page() {
  return (
    <Site>
      <IndustriesIndex />
    </Site>
  );
}
