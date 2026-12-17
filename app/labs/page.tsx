import { LabsMain } from "../labs-main";
import { pageMeta } from "../meta";
import Site from "../site";

export const metadata = pageMeta({
  title: "AI Labs: free design tools in your browser",
  description:
    "Seven free browser tools from 1655 Studio for moving artwork, captioned reels, 3D device mockups, photo effects and more. No sign-up, nothing to install.",
  path: "/labs",
});

export default function LabsPage() {
  return (
    <Site>
      <LabsMain />
    </Site>
  );
}
