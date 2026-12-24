import type { Metadata } from "next";
import { pageMeta } from "../../meta";
import { JsonLd, toolGraph } from "../../schema";
import Site from "../../site";
import { AnalyzerMain } from "../../tool-pages";
import { ANALYZER } from "../../tools-data";

export const metadata: Metadata = pageMeta({ title: ANALYZER.seoTitle, description: ANALYZER.seoDescription, path: ANALYZER.path, card: ANALYZER.slug });

export default function Page() {
  return (
    <>
      <JsonLd data={toolGraph(ANALYZER)} />
      <Site>
        <AnalyzerMain />
      </Site>
    </>
  );
}
