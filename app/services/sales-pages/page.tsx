import { serviceMeta } from "../../meta";
import { JsonLd, serviceGraph } from "../../schema";
import { SERVICES } from "../../services-data";
import Site from "../../site";
import { ServicePage } from "../../studio";

const service = SERVICES.find((s) => s.slug === "sales-pages")!;

export const metadata = serviceMeta(service);

export default function Page() {
  return (
    <>
      <JsonLd data={serviceGraph(service)} />
      <Site page="inner">
        <ServicePage slug="sales-pages" />
      </Site>
    </>
  );
}
