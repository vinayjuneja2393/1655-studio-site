import { OG_SIZE, ogCard } from "../og-card";

export const alt = "Sales Path Check by 1655 Studio: a free 60-second check with a downloadable plan.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    white: "Where do your buyers",
    pink: "drop off?",
    label: "Free Sales Path Check · 8 questions · PDF plan",
  });
}
