import { pageMeta } from "../../page-meta";
import { JsonLd, serviceGraph } from "../../schema";
import { SERVICES } from "../../services-data";
import Site from "../../site";
import { ServicePage } from "../../studio";

const service = SERVICES.find((s) => s.slug === "platforms")!;

export const metadata = pageMeta("/services/platforms", service.name, service.lede);

export default function Page() {
  return (
    <>
      <JsonLd data={serviceGraph(service)} />
      <Site page="inner">
        <ServicePage slug="platforms" />
      </Site>
    </>
  );
}
