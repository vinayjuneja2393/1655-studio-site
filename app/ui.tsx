import type { CSSProperties, ReactNode } from "react";
import { BOOK_LABEL, CAL_URL } from "./links";
import s from "./site.module.css";

/** The colour band a home page section sits on. Each one sets its own background and text colours in globals.css. */
export type Surface = "base" | "warm" | "soft" | "sun" | "invert";

export const OUT_EASE = [0.22, 1, 0.36, 1] as const;

/* The entrances are CSS (see "Entrances" in globals.css), so they start with the first paint instead of waiting
   for the scripts. Delays are in seconds. */
const enter = (kind: "rise" | "fade" | "slide", delay: number) => ({
  "data-in": kind,
  style: { "--in-delay": `${delay.toFixed(2)}s` } as CSSProperties,
});

/** A headline line coming up from behind its mask. */
export const rise = (delay: number) => enter("rise", delay);

/** Text and buttons settling in. */
export const fade = (delay: number) => enter("fade", delay);

/** The first paragraph: it moves but is never invisible, so browsers (and visitors) have the text from the first paint. */
export const slide = (delay = 0) => enter("slide", delay);

export const pad = (n: number) => String(n).padStart(2, "0");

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

export function BookCta({ label = BOOK_LABEL, className }: { label?: string; className?: string }) {
  return (
    <a className={className ? `${s.cta} ${className}` : s.cta} href={CAL_URL} target="_blank" rel="noopener noreferrer">
      <Roll>{label}</Roll>
      <span className={s.ctaIcon}>
        <Arrow />
      </span>
    </a>
  );
}

/** The free self-audit at /check, for visitors who aren't ready to book. Always the secondary button. */
export function AuditCta({ label = "Audit my bio link" }: { label?: string }) {
  return (
    <a className={s.ctaGhost} href="/check">
      <Roll>{label}</Roll>
      <ArrowRight />
    </a>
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
            <span className={`${s.line} ${l.pink ? s.pinkText : ""}`} {...rise(base + i * 0.07)}>
              {l.text}
            </span>{" "}
          </span>
        ))}
      </h1>
      <div className={s.heroFoot}>
        <p className={s.lede} {...slide()}>
          {lede}
        </p>
        {children}
      </div>
    </section>
  );
}
