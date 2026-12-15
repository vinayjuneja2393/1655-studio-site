import type { Metadata } from "next";
import Site from "../site";
import { ServicesIndex } from "../studio";

export const metadata: Metadata = {
  title: "Sales pages, websites, emails and platform setup for coaches",
  description:
    "Home base + offer copy, sales and launch pages, emails and funnels, and Kajabi, Skool or Circle setup for creators, coaches and consultants.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <Site page="inner">
      <ServicesIndex />
    </Site>
  );
}
