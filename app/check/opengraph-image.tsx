import { OG_SIZE, ogCard } from "../og-card";

export const alt = "Free bio link audit by 1655 Studio: 8 questions, one minute, a downloadable fix plan.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    white: "Where do your buyers",
    pink: "drop off?",
    label: "Free bio link audit · 8 questions · PDF plan",
  });
}
