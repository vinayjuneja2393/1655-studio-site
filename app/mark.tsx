"use client";

import { useInView, useReducedMotion } from "framer-motion";
import * as motion from "framer-motion/m";
import { useRef, type CSSProperties, type ReactNode } from "react";
import m from "./mark.module.css";

type Kind = "circle" | "underline" | "strike";

/* Pen strokes, drawn by hand in each box. The SVG stretches to the word, so the marks wobble a little
   differently on every word, like a real marker would. */
const STROKES: Record<Kind, { viewBox: string; paths: string[]; width: number }> = {
  circle: {
    viewBox: "0 0 200 80",
    paths: ["M160 10C110 0 30 4 10 28C-4 46 30 74 100 76C160 78 198 60 194 36C190 14 150 4 100 6C80 7 60 10 46 16"],
    width: 3.2,
  },
  underline: {
    viewBox: "0 0 200 24",
    paths: ["M3 14C50 7 120 5 197 10", "M28 20C80 15 140 14 182 17"],
    width: 3.4,
  },
  strike: {
    viewBox: "0 0 200 24",
    paths: ["M2 14C60 9 130 15 198 9"],
    width: 3.6,
  },
};

const DRAW = [0.65, 0, 0.35, 1] as const;

/**
 * A word marked by hand: circled, underlined or struck through. It draws once, when it scrolls into view,
 * or with CSS alone at `drawAt` seconds after the page’s entrance begins (the hero, which can’t wait for scripts).
 * With reduced motion it is simply there.
 */
export function Mark({
  children,
  kind = "circle",
  drawAt,
  delay = 0,
}: {
  children: ReactNode;
  kind?: Kind;
  drawAt?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const stroke = STROKES[kind];
  const duration = kind === "circle" ? 0.6 : 0.4;

  return (
    <span ref={ref} className={m.mark} data-kind={kind}>
      {children}
      <svg className={m.svg} viewBox={stroke.viewBox} preserveAspectRatio="none" fill="none" aria-hidden="true">
        {stroke.paths.map((d, i) => drawAt !== undefined ? (
          <path
            key={d}
            className={m.draw}
            d={d}
            pathLength={1}
            stroke="currentColor"
            strokeWidth={i === 0 ? stroke.width : stroke.width * 0.7}
            strokeLinecap="round"
            style={{ "--in-delay": `${(drawAt + i * 0.22).toFixed(2)}s`, animationDuration: `${duration}s` } as CSSProperties}
          />
        ) : (
          <motion.path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth={i === 0 ? stroke.width : stroke.width * 0.7}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={seen || reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration, ease: DRAW, delay: delay + i * 0.22 },
              opacity: { duration: 0.01, delay: delay + i * 0.22 },
            }}
          />
        ))}
      </svg>
    </span>
  );
}
