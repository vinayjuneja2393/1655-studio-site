import { OG_SIZE, ogCard } from "./og-card";

export const alt = "1655 Studio: Your content sells. Your page should too.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    white: "Your content sells.",
    pink: "Your page should too.",
    label: "Offer, home base and checkout for creators, coaches and consultants",
  });
}
