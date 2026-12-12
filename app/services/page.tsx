import { pageMeta } from "../page-meta";
import Site from "../site";
import { ServicesIndex } from "../studio";

export const metadata = pageMeta("/services", "Sales pages, email and course setup", "Choose what your buyers need next. Get a clear offer page, a working checkout, automated follow-up emails or a connected course platform.");

export default function ServicesPage() {
  return (
    <Site page="inner">
      <ServicesIndex />
    </Site>
  );
}
