import type { Metadata } from "next";
import { pageMeta } from "../../meta";
import { JsonLd, toolGraph } from "../../schema";
import Site from "../../site";
import { PickerMain } from "../../tool-pages";
import { PICKER } from "../../tools-data";

export const metadata: Metadata = pageMeta({ title: PICKER.seoTitle, description: PICKER.seoDescription, path: PICKER.path, card: PICKER.slug });

export default function Page() {
  return (
    <>
      <JsonLd data={toolGraph(PICKER)} />
      <Site>
        <PickerMain />
      </Site>
    </>
  );
}
