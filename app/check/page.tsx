import type { Metadata } from "next";
import { PathCheckMain } from "../path-check";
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
    "Free bio link audit for coaches and creators. Eight yes-or-no questions show where buyers drop off before your checkout, then you get a fix plan. No email.",
};

export default function CheckPage() {
  return (
    <Site>
      <PathCheckMain />
    </Site>
  );
}
