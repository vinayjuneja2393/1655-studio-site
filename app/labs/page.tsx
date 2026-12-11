import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "AI Labs",
  alternates: { canonical: "/labs" },
  description:
    "Free browser tools from 1655 Studio: Shadra turns images into moving artwork, Strands draws your name in moving lines, Reelsmith edits talking-head reels with captions, Moviq turns screenshots into motion showcases, Diora puts your screens on real 3D devices, Stipple puts real-time effects on photos and videos, and Foilpop tears open a 3D card pack you design.",
};

export default function LabsPage() {
  return <Site page="labs" />;
}
