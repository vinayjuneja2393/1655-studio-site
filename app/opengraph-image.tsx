import { OG_SIZE, ogCard } from "./og-card";

export const alt = "1655 Studio: Websites for people who sell what they already know.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    white: "Websites for people",
    pink: "who sell what they know.",
    label: "Sales pages and websites for creators, coaches and consultants",
  });
}
