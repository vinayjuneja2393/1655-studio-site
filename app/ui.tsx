import { motion } from "framer-motion";
import type { ReactNode } from "react";
import s from "./site.module.css";

/** The colour band a home page section sits on. Each one sets its own background and text colours in globals.css. */
export type Surface = "base" | "warm" | "soft" | "sun" | "invert";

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

export function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.72H5.57l11.1 14.46Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="8" cy="8.2" r="1.3" fill="currentColor" />
      <path
        d="M8 11.4V17M12 17v-5.6M12 14.2c0-1.7 1-2.8 2.3-2.8s2.1.9 2.1 2.6v3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Line = { text: string; pink?: boolean };

/** Short page header used by inner pages: masked headline lines, then a lede row. */
export function PageHero({ topic, lines, lede, children }: { topic?: string; lines: Line[]; lede: string; children?: ReactNode }) {
  const base = 0.1;
  return (
    <section className={`${s.hero} ${s.pageHero}`}>
      <h1 className={s.headline} aria-label={[topic, lines.map((l) => l.text).join(" ")].filter(Boolean).join(": ")}>
        {topic && (
          <>
            <span className={s.headTopic}>{topic}</span>{" "}
          </>
        )}
        {lines.map((l, i) => (
          <span key={l.text} className={s.lineMask}>
            <motion.span className={`${s.line} ${l.pink ? s.pinkText : ""}`} {...rise(base + i * 0.07)}>
              {l.text}
            </motion.span>{" "}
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
