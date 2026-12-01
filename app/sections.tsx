"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { OUTCOMES, PROCESS, TOOLS } from "./home-data";
import { CAL_URL } from "./links";
import s from "./site.module.css";
import { Arrow, ArrowRight, OUT_EASE, Roll } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: OUT_EASE, delay: i * 0.06 },
});

function Ctas() {
  return (
    <div className={s.stepsFoot}>
      <a className={s.cta} href={CAL_URL} target="_blank" rel="noopener noreferrer">
        <Roll>Book a call</Roll>
        <span className={s.ctaIcon}>
          <Arrow />
        </span>
      </a>
      <a className={s.ctaGhost} href="/check">
        <Roll>Check my page</Roll>
        <ArrowRight />
      </a>
    </div>
  );
}

/* ---------- What you get: rows that flood yellow on hover or focus ---------- */

export function Outcomes() {
  return (
    <section id="what-you-get" className={s.list} aria-labelledby="offer-title">
      <h2 id="offer-title" className={s.listTitle}>
        What you get
      </h2>
      <div className={s.outcomes}>
        {OUTCOMES.map((o, i) => (
          <motion.article key={o.name} className={s.outcome} {...reveal(i)}>
            <span className={s.outcomeFill} aria-hidden="true" />
            <h3 className={s.outcomeName}>{o.name}</h3>
            <p className={s.outcomeText}>{o.outcome}</p>
            <div className={s.outcomeSide}>
              <ul className={s.outcomeIncludes}>
                {o.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className={s.outcomeLink} href={CAL_URL} target="_blank" rel="noopener noreferrer">
                Talk about {o.name}
                <Arrow />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
      <p className={s.sectionNote}>Every plan is shaped around you and quoted at a fixed price on a short call.</p>
    </section>
  );
}

/* ---------- How it works: a pinned path the steps slide along ---------- */

const STAGES = PROCESS.length + 1; // six steps plus the closing "Your turn" panel

function ProcessPath() {
  const wrap = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.0005 });
  const distance = useMotionValue(0);
  const x = useTransform(() => -progress.get() * distance.get());
  const [active, setActive] = useState(0);

  // Only the step index lives in React state, so re-renders happen per step, not per frame.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(STAGES - 1, Math.max(0, Math.round(p * (STAGES - 1))));
    setActive((a) => (a === i ? a : i));
  });

  useEffect(() => {
    const t = track.current;
    const v = viewport.current;
    if (!t || !v) return;
    const measure = () => distance.set(Math.max(0, t.scrollWidth - v.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    ro.observe(v);
    return () => ro.disconnect();
  }, [distance]);

  const jump = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (range * i) / (STAGES - 1), behavior: "smooth" });
  };

  const shown = Math.min(active + 1, PROCESS.length);

  return (
    <section
      ref={wrap}
      id="how-it-works"
      className={s.path}
      style={{ height: `${STAGES * 70}svh` }}
      aria-labelledby="process-title"
    >
      <div className={s.pathSticky}>
        <div className={s.pathHead}>
          <div>
            <h2 id="process-title" className={s.listTitle}>
              How it works
            </h2>
            <p className={s.pathHint}>From your post to paid, in six steps. Scroll to walk it.</p>
          </div>
          <p className={s.pathCount} aria-hidden="true">
            <span className={s.pathCountMask}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={shown}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.35, ease: OUT_EASE }}
                >
                  {pad(shown)}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className={s.pathCountTotal}>/{pad(PROCESS.length)}</span>
          </p>
        </div>

        <div ref={viewport} className={s.pathViewport}>
          <motion.div ref={track} className={s.pathTrack} style={{ x }}>
            {PROCESS.map((p, i) => (
              <article key={p.title} className={s.pathPanel} data-active={i === active}>
                <span className={s.pathNum} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <div>
                  <span className={s.pathTime}>{p.time}</span>
                  <h3 className={s.pathTitle}>{p.title}</h3>
                  <p className={s.pathText}>{p.text}</p>
                </div>
              </article>
            ))}
            {/* Focusing a CTA here scrolls the path to this panel, so keyboard focus never lands off-screen. */}
            <div
              className={`${s.pathPanel} ${s.pathPanelCta}`}
              data-active={active === STAGES - 1}
              onFocusCapture={() => jump(STAGES - 1)}
            >
              <p className={s.pathTitle}>Your turn.</p>
              <p className={s.pathText}>Book a call. Your free teardown lands within 24 hours.</p>
              <div className={s.turnActions}>
                <a className={s.turnBtn} href={CAL_URL} target="_blank" rel="noopener noreferrer">
                  <Roll>Book a call</Roll>
                  <Arrow />
                </a>
                <a className={s.turnLink} href="/check">
                  Or check my page first
                  <ArrowRight />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <div className={s.rail} style={{ "--n": STAGES } as CSSProperties}>
          <span className={s.railLine} aria-hidden="true">
            <motion.span className={s.railFill} style={{ scaleX: progress }} />
          </span>
          {Array.from({ length: STAGES }, (_, i) => {
            const label = i < PROCESS.length ? PROCESS[i].title : "Your turn";
            return (
              <button
                key={label}
                type="button"
                className={s.railNode}
                data-done={i < active}
                aria-current={i === active ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${label}`}
                onClick={() => jump(i)}
              >
                <span className={s.railDot} aria-hidden="true" />
                <span className={s.railLabel} aria-hidden="true">
                  {i < PROCESS.length ? pad(i + 1) : "Go"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Reduced-motion version: the same steps as a plain list. */
function ProcessList() {
  return (
    <section id="how-it-works" className={s.list} aria-labelledby="process-title">
      <h2 id="process-title" className={s.listTitle}>
        How it works
      </h2>
      <ol className={s.steps}>
        {PROCESS.map((p, i) => (
          <li key={p.title} className={s.step}>
            <span className={s.stepNum} aria-hidden="true">
              {pad(i + 1)}
            </span>
            <div>
              <h3 className={s.stepTitle}>{p.title}</h3>
              <p className={s.stepText}>{p.text}</p>
            </div>
            <span className={s.stepTime}>{p.time}</span>
          </li>
        ))}
      </ol>
      <Ctas />
    </section>
  );
}

export function Process() {
  return useReducedMotion() ? <ProcessList /> : <ProcessPath />;
}

/* ---------- Works with: two rows that speed up and flip with your scroll ---------- */

const wrapRange = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function MarqueeRow({ items, speed, outline }: { items: string[]; speed: number; outline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const direction = useRef(1);
  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!inView) return; // nothing to move while it's off-screen
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    let moveBy = direction.current * speed * (delta / 1000);
    moveBy += direction.current * moveBy * b;
    baseX.set(baseX.get() + moveBy);
  });

  const list = (hidden: boolean) => (
    <ul className={s.marqueeList} aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );

  return (
    <div ref={ref} className={`${s.vRow} ${outline ? s.vOutline : ""}`}>
      <motion.div className={s.vTrack} style={{ x }}>
        {list(outline ?? false)}
        {list(true)}
      </motion.div>
    </div>
  );
}

export function Tools() {
  const reduce = useReducedMotion();
  return (
    <section className={`${s.list} ${s.toolsSection}`} aria-labelledby="tools-title">
      <h2 id="tools-title" className={s.listTitle}>
        Works with
      </h2>
      <div className={s.marquee}>
        {reduce ? (
          <ul className={`${s.marqueeList} ${s.marqueeStatic}`}>
            {TOOLS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : (
          <>
            <MarqueeRow items={TOOLS} speed={-1.6} />
            <MarqueeRow items={[...TOOLS].reverse()} speed={1.6} outline />
          </>
        )}
      </div>
    </section>
  );
}
