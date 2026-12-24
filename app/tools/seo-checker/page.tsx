import type { Metadata } from "next";
import { pageMeta } from "../../meta";
import { JsonLd, toolGraph } from "../../schema";
import Site from "../../site";
import { SeoMain } from "../../tool-pages";
import { SEO_CHECKER } from "../../tools-data";

export const metadata: Metadata = pageMeta({ title: SEO_CHECKER.seoTitle, description: SEO_CHECKER.seoDescription, path: SEO_CHECKER.path, card: SEO_CHECKER.slug });

export default function Page() {
  return (
    <>
      <JsonLd data={toolGraph(SEO_CHECKER)} />
      <Site>
        <SeoMain />
      </Site>
    </>
  );
}
