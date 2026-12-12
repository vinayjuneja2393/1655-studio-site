import { OG_SIZE, ogCard } from "./og-card";

export const alt = "1655 Studio: They’re ready to buy. Why make them wait?";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    white: "They’re ready to buy.",
    pink: "Why make them wait?",
    label: "Offer, home base and checkout for creators, coaches and consultants",
  });
}
