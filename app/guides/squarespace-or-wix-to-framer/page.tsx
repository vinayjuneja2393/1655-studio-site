import { GUIDES } from "../../guides-data";
import { guideMeta } from "../../meta";
import { JsonLd, guideGraph } from "../../schema";
import Site from "../../site";
import { GuidePage } from "../../studio";

const guide = GUIDES.find((g) => g.slug === "squarespace-or-wix-to-framer")!;

export const metadata = guideMeta(guide);

export default function Page() {
  return (
    <>
      <JsonLd data={guideGraph(guide)} />
      <Site>
        <GuidePage slug="squarespace-or-wix-to-framer" />
      </Site>
    </>
  );
}
