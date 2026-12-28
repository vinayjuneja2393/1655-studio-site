"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";
import m from "./mark.module.css";

type Kind = "circle" | "underline" | "strike";

/* Pen strokes, drawn by hand in each box. The SVG stretches to the word, so the marks wobble a little
   differently on every word, like a real marker would. */
const STROKES: Record<Kind, { viewBox: string; paths: string[]; width: number }> = {
  circle: {
    viewBox: "0 0 200 80",
    paths: ["M160 10C110 0 30 4 10 28C-4 46 30 74 100 76C160 78 198 60 194 36C190 14 150 4 100 6C80 7 60 10 46 16"],
    width: 3.6,
  },
  underline: {
    viewBox: "0 0 200 24",
    paths: ["M3 14C50 7 120 5 197 10", "M28 20C80 15 140 14 182 17"],
    width: 6.4,
  },
  strike: {
    viewBox: "0 0 200 24",
    paths: ["M2 14C60 9 130 15 198 9"],
    width: 3.6,
  },
};

/**
 * A word marked by hand: circled, underlined or struck through. It draws once, when it scrolls into view,
 * or at `drawAt` seconds after the page’s entrance begins (the hero, which can’t wait for scripts).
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
  const stroke = STROKES[kind];
  const waits = drawAt === undefined;

  return (
    <span ref={ref} className={m.mark} data-kind={kind}>
      {children}
      <svg
        className={m.svg}
        data-wait={waits && !seen ? "" : undefined}
        style={waits ? ({ "--in-base": "0s" } as CSSProperties) : undefined}
        viewBox={stroke.viewBox}
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {stroke.paths.map((d, i) => (
          <path
            key={d}
            className={m.draw}
            d={d}
            pathLength={1}
            stroke="currentColor"
            strokeWidth={i === 0 ? stroke.width : stroke.width * 0.7}
            strokeLinecap="round"
            style={
              {
                "--in-delay": `${((drawAt ?? delay) + i * 0.22).toFixed(2)}s`,
                animationDuration: kind === "circle" ? "0.6s" : "0.4s",
              } as CSSProperties
            }
          />
        ))}
      </svg>
    </span>
  );
}
