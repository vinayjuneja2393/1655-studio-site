"use client";

import { useInView, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import * as m from "framer-motion/m";
import { useRef, useState } from "react";
import t from "./studio.module.css";
import { OUT_EASE } from "./ui";

const sceneStep: Variants = {
  waiting: { opacity: 0, y: 14, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.36, ease: OUT_EASE } },
};

const stampStep: Variants = {
  waiting: { opacity: 0, scale: 1.35, rotate: 10 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", duration: 0.42, bounce: 0.18 } },
};

export function BuyerStory({ checkout = false }: { checkout?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Track a stationary wrapper so the moving panel never shifts its own scroll thresholds.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 52%"] });
  const y = useTransform(scrollYProgress, [0, 1], [checkout ? 86 : 48, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [checkout ? 2.4 : -2.4, 0]);
  const visible = useInView(ref, { amount: 0.28 });
  const [replay, setReplay] = useState(0);
  const title = checkout ? "With 1655" : "Today";
  return (
    <div ref={ref} className={t.storyTrack}>
      <m.article
        className={t.story}
        data-checkout={checkout || undefined}
        style={reduce ? undefined : { y, scale, rotate }}
      >
        <div className={t.storyBar}>
          <h3>{title}</h3>
          <button type="button" onClick={() => setReplay(n => n + 1)} aria-label={`Replay animation for ${title}`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
            </svg>
            Replay
          </button>
        </div>
        <m.div
          key={replay}
          className={t.scene}
          initial={replay && !reduce ? "waiting" : false}
          animate={reduce || visible ? "visible" : "waiting"}
          variants={{
            waiting: {},
            visible: { transition: { delayChildren: checkout && !replay ? 0.22 : 0, staggerChildren: 0.38 } },
          }}
        >
          {checkout ? (
            <>
              <p>11:42 PM · Your bio link</p>
              <h4>One tap to the offer.</h4>
              <m.ul variants={sceneStep} className={t.receipt}>
                <li>Six weeks of coaching <b>$1,200</b></li>
                <li>Weekly calls + a personal plan</li>
              </m.ul>
              <m.div variants={stampStep} className={t.stamp}>
                <svg width="30" height="30" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <circle cx="14" cy="14" r="14" fill="currentColor" />
                  <path d="m7 14 5 5 9-10" stroke="var(--pink)" strokeWidth="3" />
                </svg>
                Paid
              </m.div>
              <m.p variants={sceneStep}>11:45 PM · Welcome email sent</m.p>
            </>
          ) : (
            <>
              <p>11:42 PM · Your inbox</p>
              <h4>Nine links. One DM.</h4>
              <m.div variants={sceneStep} className={t.message}>Hey! How much is coaching?</m.div>
              <m.div variants={sceneStep} className={t.reply}>Just saw this! It’s $1,200 for six weeks.</m.div>
              <m.p variants={sceneStep}>8:16 AM · Seen</m.p>
            </>
          )}
        </m.div>
      </m.article>
    </div>
  );
}
