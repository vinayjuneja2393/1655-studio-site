import { pageMeta } from "../meta";
import Site from "../site";
import { PrivacyMain } from "../studio";

export const metadata = pageMeta({
  title: "Privacy policy",
  description: "What the 1655 Studio website collects about you, who sees it and how to get it deleted.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Site>
      <PrivacyMain />
    </Site>
  );
}
