import type { Metadata } from "next";
import { JsonLd, serviceGraph } from "../../schema";
import { SERVICES } from "../../services-data";
import Site from "../../site";
import { ServicePage } from "../../studio";

const service = SERVICES.find((s) => s.slug === "platforms")!;

export const metadata: Metadata = {
  title: service.name,
  description: service.lede,
  alternates: { canonical: "/services/platforms" },
};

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
