import type { Metadata } from "next";
import { pageMeta } from "../meta";
import Site from "../site";
import { ToolsMain } from "../tool-pages";
import { TOOLS_PAGE } from "../tools-data";

export const metadata: Metadata = pageMeta({ title: TOOLS_PAGE.seoTitle, description: TOOLS_PAGE.seoDescription, path: TOOLS_PAGE.path, card: "tools" });

export default function Page() {
  return (
    <Site>
      <ToolsMain />
    </Site>
  );
}
