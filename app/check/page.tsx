import { pageMeta } from "../page-meta";
import Site from "../site";

export const metadata = pageMeta("/check", "Free bio link audit", "Check the path from your post to checkout. Answer eight questions in about a minute and download a list of fixes without sharing your email.");

export default function CheckPage() {
  return <Site page="check" />;
}
