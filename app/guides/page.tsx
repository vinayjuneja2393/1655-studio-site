import { pageMeta } from "../meta";
import Site from "../site";
import { GuidesIndex } from "../studio";

export const metadata = pageMeta({
  title: "Website migration guides",
  description:
    "Free guides for moving a website: Linktree or Stan to a website, Squarespace or Wix to Framer, and WordPress to Framer, without losing your visitors.",
  path: "/guides",
});

export default function Page() {
  return (
    <Site>
      <GuidesIndex />
    </Site>
  );
}
