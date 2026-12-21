import { CoachPage } from "../coach-page";
import { COACH_PAGE } from "../coach-page-data";
import { pageMeta } from "../meta";
import { JsonLd, coachGraph } from "../schema";
import Site from "../site";

export const metadata = pageMeta({
  title: COACH_PAGE.seoTitle,
  description: COACH_PAGE.seoDescription,
  path: COACH_PAGE.path,
  card: "websites-for-coaches",
});

export default function Page() {
  return (
    <>
      <JsonLd data={coachGraph} />
      <Site>
        <CoachPage />
      </Site>
    </>
  );
}
