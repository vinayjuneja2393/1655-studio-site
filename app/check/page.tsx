import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "Leak Check · 1655 Studio",
  description:
    "Eight questions, one minute. Find where buyers drop off between your content and your checkout.",
};

export default function CheckPage() {
  return <Site page="check" />;
}
