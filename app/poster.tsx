"use client";

import Image from "next/image";
import { motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef, useState, type PointerEvent } from "react";
import { DRAFT, money } from "./home-data";
import { Arrow, ArrowRight, Roll } from "./ui";
import p from "./poster.module.css";

function Glint({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 80" aria-hidden="true">
      <path d="M32 1C34 30 40 36 63 40C39 44 34 50 32 79C30 50 24 44 1 40C24 36 30 30 32 1Z" />
    </svg>
  );
}

const STRIP = [
  ["Sales pages", "/services/sales-pages"],
  ["Checkout", "/services/sales-pages"],
  ["Email funnels", "/services/emails"],
  ["Course platforms", "/services/platforms"],
  ["Bio link audits", "/check"],
  ["Web design", "/services/home-base"],
];

function ServiceStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={p.strip} data-paused={paused}>
      <div className={p.ribbon}>
        {[0, 1, 2].map(copy => (
          <div key={copy} aria-hidden={copy > 0}>
            {STRIP.map(([label, href]) => (
              <a key={href + label} href={href} tabIndex={copy ? -1 : 0}>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path d="M20 0V40 M0 20H40 M6 6L34 34 M6 34L34 6" fill="none" stroke="currentColor" strokeWidth="7" />
                </svg>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <button type="button" className={p.pause} onClick={() => setPaused(!paused)} aria-label={paused ? "Play service ticker" : "Pause service ticker"}>
        <svg viewBox="0 0 20 20" width="16" aria-hidden="true">
          <path fill="currentColor" d={paused ? "M5 2L18 10 5 18Z" : "M4 3H8V17H4ZM12 3H16V17H12Z"} />
        </svg>
      </button>
    </div>
  );
}

export function Poster() {
  const reduce = useReducedMotion();
  const [palette, setPalette] = useState(0);
  const rider = useAnimationControls();
  const busy = useRef(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 95, damping: 16 });
  const y = useSpring(py, { stiffness: 95, damping: 16 });

  function follow(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set(26 * ((e.clientX - rect.left) / rect.width - 0.5));
    py.set(20 * ((e.clientY - rect.top) / rect.height - 0.5));
  }

  async function kickflip() {
    if (busy.current) return;
    busy.current = true;
    setPalette(n => (n + 1) % 4);
    await rider.start(reduce
      ? { opacity: [1, .55, 1], transition: { duration: .25 } }
      : { rotate: [0, -9, 13, -4, 0], y: ["0%", "3%", "-9%", "2%", "0%"], scale: [1, .91, 1.06, .98, 1],
          transition: { duration: .68, times: [0, .19, .51, .81, 1], ease: "easeInOut" } });
    busy.current = false;
  }

  return (
    <>
      <section className={p.poster} data-paint={palette} onPointerMove={follow} onPointerLeave={() => { px.set(0); py.set(0); }}>
        <div className={p.stage}>
          <h1 className={p.type}>
            <span>Turn clicks</span>{" "}
            <span>into <em>sales.<svg viewBox="0 0 370 34" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 25Q133 -4 364 8Q178 11 53 31Q115 24 246 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg></em></span>
          </h1>
          <div className={p.copy}>
            <p>I build sales pages, checkout and email follow-ups for creators, coaches and consultants.</p>
            <div className={p.links}>
              <a className={p.buy} href="#start-smaller">
                <Roll>{`See the ${money(DRAFT.price)} draft`}</Roll><ArrowRight />
              </a>
              <a className={p.more} href="#pricing">View pricing <Arrow /></a>
            </div>
          </div>
          <div className={p.art}>
            <Glint className={p.one} /><Glint className={p.two} /><Glint className={p.three} />
            <svg className={p.bolt} viewBox="0 0 74 93" aria-hidden="true">
              <path d="M50 3 6 50 32 47 13 89 69 32 41 36 72 3Z" stroke="black" strokeWidth="4" strokeLinejoin="round" fill="var(--yellow)" />
            </svg>
            <motion.div style={{ x, y }}>
              <motion.button type="button" onClick={kickflip} animate={rider} className={p.fox} aria-label="Make the fox jump and switch colors">
                <Image src="/fox-leap.webp" width={1254} height={1254} alt="1655’s fox leaping through a swirl of paint to catch a star" preload unoptimized draggable={false} />
              </motion.button>
            </motion.div>
            <button type="button" className={p.mix} onClick={kickflip}>
              <span aria-hidden="true"><i/><i/><i/></span>
              Mix colors
              <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.6" fill="none" aria-hidden="true"><path d="M20 10a8.5 8.5 0 1 0-.7 7M20 3v7h-7"/></svg>
            </button>
          </div>
        </div>
      </section>
      <ServiceStrip />
    </>
  );
}
