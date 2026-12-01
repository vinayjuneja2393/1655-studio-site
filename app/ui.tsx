import { motion } from "framer-motion";
import type { ReactNode } from "react";
import s from "./site.module.css";

export const OUT_EASE = [0.22, 1, 0.36, 1] as const;

export const rise = (delay: number) => ({
  initial: { y: "110%" },
  animate: { y: "0%" },
  transition: { duration: 0.7, ease: OUT_EASE, delay },
});

export const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: OUT_EASE, delay },
});

export function Roll({ children }: { children: string }) {
  return (
    <span className={s.roll}>
      <span className={s.rollInner}>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg className={s.arrow} viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M6.5 17.5L16 8M8 8h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

/** Straight arrow for secondary actions, so they never read as the main CTA. */
export function ArrowRight() {
  return (
    <svg className={s.arrowRight} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

type Line = { text: string; pink?: boolean };

/** Short page header used by inner pages: masked headline lines, then a lede row. */
export function PageHero({ lines, lede, children }: { lines: Line[]; lede: string; children?: ReactNode }) {
  const base = 0.1;
  return (
    <section className={`${s.hero} ${s.pageHero}`}>
      <h1 className={s.headline} aria-label={lines.map((l) => l.text).join(" ")}>
        {lines.map((l, i) => (
          <span key={l.text} className={s.lineMask}>
            <motion.span className={`${s.line} ${l.pink ? s.pinkText : ""}`} {...rise(base + i * 0.07)}>
              {l.text}
            </motion.span>
          </span>
        ))}
      </h1>
      <div className={s.heroFoot}>
        <motion.p className={s.lede} {...fade(base + 0.25)}>
          {lede}
        </motion.p>
        {children}
      </div>
    </section>
  );
}
