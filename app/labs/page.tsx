import { pageMeta } from "../page-meta";
import Site from "../site";

export const metadata = pageMeta("/labs", "AI Labs for creators", "Turn photos, reels and screenshots into launch visuals with seven free browser tools from 1655 Studio. Open a tool and start without an account.");

export default function LabsPage() {
  return <Site page="labs" />;
}
