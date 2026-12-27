import type { ReactNode } from "react";
import { Fox } from "./fox";
import css from "./home.module.css";
import { ArrowRight } from "./ui";

/** The site's block button: words on the left, and on hover the arrow leaves and the fox looks in from the right. */
export function BlockButton({ href, children, tone = "ink", label }: { href: string; children: ReactNode; tone?: "ink" | "cream" | "pink"; label?: string }) {
  const out = href.startsWith("http");
  return (
    <a
      className={css.block}
      data-kind={tone}
      href={href}
      aria-label={label}
      {...(out && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <span>{children}</span>
      <ArrowRight />
      <Fox className={css.blockFox} eye="var(--block-bg)" />
    </a>
  );
}
