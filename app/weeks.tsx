"use client";

import { AnimatePresence, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState } from "react";
import { LIVE_IN, WEEKS, WEEKS_NOTE } from "./home-data";
import { Mark } from "./mark";
import s from "./site.module.css";
import t from "./studio.module.css";
import { AuditCta, BookCta, OUT_EASE, pad, type Surface } from "./ui";

/* ---------- How it works: start to live in 15 days. The rail fills as you scroll; the step in the middle of the screen lights up. ---------- */

type Week = (typeof WEEKS)[number];

const stepState = (i: number, active: number) => (i < active ? "done" : i === active ? "active" : "next");

function WeekItem({ w, i, active, onActive }: { w: Week; i: number; active: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  return (
    <li ref={ref} id={`step-${i + 1}`} className={t.week} data-state={stepState(i, active)}>
      <span className={t.weekNode} aria-hidden="true" />
      <p className={t.weekLabel}>
        {pad(i + 1)} · {w.label}
      </p>
      <h3 className={t.weekTitle}>{w.title}</h3>
      <p className={t.weekText}>{w.text}</p>
    </li>
  );
}

export function Weeks({ surface }: { surface?: Surface } = {}) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className={s.list} data-surface={surface} aria-labelledby="process-title">
      <p className={s.listTitle}>How it works</p>
      <div className={t.weeksLayout}>
        <div className={t.weeksAside}>
          <h2 id="process-title" className={t.bigTitle}>
            Live in <Mark kind="underline">{LIVE_IN}.</Mark>
          </h2>
          <p className={t.weeksNow} aria-hidden="true">
            {/* "wait": the old step leaves before the new one arrives, so two labels never overlap. */}
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={active}
                initial={{ opacity: 0, y: "30%", filter: "blur(4px)" }}
                animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                exit={{ opacity: 0, y: "-20%", filter: "blur(4px)", transition: { duration: 0.14, ease: OUT_EASE } }}
                transition={{ duration: 0.24, ease: OUT_EASE }}
              >
                {WEEKS[active].label}
              </m.span>
            </AnimatePresence>
          </p>
          <p className={t.headNote}>{WEEKS_NOTE}</p>
          <div className={t.weeksCtas}>
            <BookCta />
            <AuditCta />
          </div>
        </div>

        <div>
          <div ref={wrap} className={t.weeksWrap}>
            <span className={t.weeksRail} aria-hidden="true">
              <m.span className={t.weeksFill} style={{ scaleY: reduce ? 1 : fill }} />
            </span>
            <ol className={t.weeks}>
              {WEEKS.map((w, i) => (
                <WeekItem key={w.label} w={w} i={i} active={active} onActive={setActive} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
