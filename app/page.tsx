import type { Metadata } from "next";
import { HomeMain } from "./home-main";
import { JsonLd, faqGraph } from "./schema";
import Site from "./site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqGraph} />
      <Site>
        <HomeMain />
      </Site>
    </>
  );
}
