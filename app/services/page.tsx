import { pageMeta } from "../meta";
import Site from "../site";
import { ServicesIndex } from "../studio";

export const metadata = pageMeta({
  title: "Sales pages and websites for coaches: services",
  description:
    "Sales pages, bio link pages, emails, and Kajabi, Skool or Circle setup for coaches, creators and consultants. Written and built by one person.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Site page="inner">
      <ServicesIndex />
    </Site>
  );
}
