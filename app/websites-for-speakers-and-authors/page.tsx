import { industryAt } from "../industries-data";
import { IndustryPage } from "../industry-page";
import { industryMeta } from "../meta";
import { JsonLd, industryGraph } from "../schema";
import Site from "../site";

const page = industryAt("/websites-for-speakers-and-authors");

export const metadata = industryMeta(page);

export default function Page() {
  return (
    <>
      <JsonLd data={industryGraph(page)} />
      <Site>
        <IndustryPage page={page} />
      </Site>
    </>
  );
}
