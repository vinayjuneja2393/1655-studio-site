import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "Free bio link audit",
  alternates: { canonical: "/check" },
  openGraph: {
    title: "Free bio link audit · 1655 Studio",
    description: "For coaches, creators and consultants: 8 yes-or-no questions, one minute, and a fix plan you can download.",
    url: "/check",
  },
  description:
    "A free audit for coaches, creators and consultants. Eight yes-or-no questions show where buyers drop off between your post and your checkout, then you download a fix plan. No email.",
};

export default function CheckPage() {
  return <Site page="check" />;
}
