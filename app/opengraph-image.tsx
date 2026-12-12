import { OG_SIZE, ogCard } from "./og-card";

export const alt = "1655 Studio: Turn clicks into sales.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    white: "Turn clicks",
    pink: "into sales.",
    label: "Offer, home base and checkout for creators, coaches and consultants",
  });
}
