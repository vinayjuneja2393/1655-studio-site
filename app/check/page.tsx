import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "Sales Path Check",
  alternates: { canonical: "/check" },
  openGraph: {
    title: "Sales Path Check · 1655 Studio",
    description: "Eight questions, one minute, and a free step-by-step plan you can download.",
    url: "/check",
  },
  description:
    "Eight questions, one minute. See where buyers drop off between your post and your checkout, and download a step-by-step plan.",
};

export default function CheckPage() {
  return <Site page="check" />;
}
