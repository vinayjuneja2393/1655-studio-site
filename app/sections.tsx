"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CONCEPTS, TOOLS, WEEKS, WEEKS_NOTE } from "./home-data";
import { CAL_URL } from "./links";
import { SERVICES, serviceHref } from "./services-data";
import s from "./site.module.css";
import t from "./studio.module.css";
import { Arrow, ArrowRight, OUT_EASE, Roll } from "./ui";

export const pad = (n: number) => String(n).padStart(2, "0");

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: OUT_EASE, delay: i * 0.06 },
});

export function BookCta({ label = "Book a call" }: { label?: string }) {
  return (
    <a className={s.cta} href={CAL_URL} target="_blank" rel="noopener noreferrer">
      <Roll>{label}</Roll>
      <span className={s.ctaIcon}>
        <Arrow />
      </span>
    </a>
  );
}

/* ---------- Services: rows that flood yellow on hover or focus; the whole row opens the service page ---------- */

export function Services({ title = "Services" }: { title?: string }) {
  return (
    <section id="services" className={s.list} aria-labelledby="services-title">
      <h2 id="services-title" className={s.listTitle}>
        {title}
      </h2>
      <div className={s.outcomes}>
        {SERVICES.map((sv, i) => (
          <motion.article key={sv.slug} className={`${s.outcome} ${t.serviceRow}`} {...reveal(i)}>
            <span className={s.outcomeFill} aria-hidden="true" />
            <div>
              <span className={t.serviceNum}>{pad(i + 1)}</span>
              <h3 className={t.serviceName}>
                <a className={t.serviceLink} href={serviceHref(sv.slug)}>
                  {sv.name}
                </a>
              </h3>
            </div>
            <p className={s.outcomeText}>{sv.short}</p>
            <div className={s.outcomeSide}>
              <ul className={s.outcomeIncludes}>
                {sv.includes.slice(0, 4).map((x) => (
                  <li key={x.title}>{x.title}</li>
                ))}
              </ul>
              <span className={s.outcomeLink} aria-hidden="true">
                See what’s included
                <Arrow />
              </span>
            </div>
          </motion.article>
        ))}
      </div>
      <p className={s.sectionNote}>Take one, or put two or three together. Every project gets a fixed price on a short call.</p>
    </section>
  );
}

/* ---------- Work: concept builds. Hovering a card scrolls the page inside the frame. ---------- */

type Concept = (typeof CONCEPTS)[number];

export function ConceptCard({ c, i }: { c: Concept; i: number }) {
  const style = { "--m-bg": c.mock.bg, "--m-ink": c.mock.ink, "--m-accent": c.mock.accent } as CSSProperties;
  return (
    <motion.article className={t.concept} {...reveal(i % 2)}>
      <div className={t.mock} style={style} aria-hidden="true">
        <span className={t.mockLabel}>Concept</span>
        <div className={t.mockPage}>
          <div className={t.mockNav}>
            <b>{c.name}</b>
          </div>
          <p className={t.mockHeadline}>{c.mock.headline}</p>
          <span className={t.mockBar} style={{ width: "72%" }} />
          <span className={t.mockBar} style={{ width: "52%" }} />
          <div className={t.mockActions}>
            <span className={t.mockCta}>{c.mock.cta}</span>
            <span className={t.mockPrice}>{c.mock.price}</span>
          </div>
          <div className={t.mockProof}>
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className={t.mockGrid}>
            <span />
            <span />
            <span />
          </div>
          <div className={`${t.mockGrid} ${t.mockGridWide}`}>
            <span />
            <span />
          </div>
        </div>
      </div>
      <div>
        <p className={t.conceptNum}>{pad(i + 1)} · Concept</p>
        <h3 className={t.conceptName}>{c.name}</h3>
        <p className={t.conceptWho}>
          {c.who} · {c.offer}
        </p>
        <p className={t.conceptBrief}>{c.brief}</p>
        <p className={t.conceptTags}>
          {c.services.map((slug) => (
            <a key={slug} href={serviceHref(slug)}>
              {SERVICES.find((sv) => sv.slug === slug)?.name}
            </a>
          ))}
        </p>
      </div>
    </motion.article>
  );
}

export function Work() {
  return (
    <section id="work" className={s.list} aria-labelledby="work-title">
      <p className={s.listTitle}>Work</p>
      <div className={t.sectionHead}>
        <h2 id="work-title" className={t.bigTitle}>
          Four pages I’d build for you.
        </h2>
        <p className={t.headNote}>
          Concepts, not clients (yet). Each one is a real kind of business I build for, and the problem I’d fix first.
        </p>
      </div>
      <div className={t.workGrid}>
        {CONCEPTS.map((c, i) => (
          <ConceptCard key={c.name} c={c} i={i} />
        ))}
      </div>
    </section>
  );
}

/* ---------- How it works: week by week. The rail fills as you scroll; the week in the middle of the screen lights up. ---------- */

function WeekItem({ w, i, active, onActive }: { w: (typeof WEEKS)[number]; i: number; active: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  return (
    <li ref={ref} className={t.week} data-active={i === active} data-done={i < active}>
      <span className={t.weekDot} aria-hidden="true" />
      <p className={t.weekLabel}>{w.label}</p>
      <h3 className={t.weekTitle}>{w.title}</h3>
      <p className={t.weekText}>{w.text}</p>
      <p className={t.weekYou}>
        <span>Your part</span>
        {w.you}
      </p>
    </li>
  );
}

export function Weeks() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className={s.list} aria-labelledby="process-title">
      <p className={s.listTitle}>How it works</p>
      <div className={t.weeksLayout}>
        <div className={t.weeksAside}>
          <h2 id="process-title" className={t.bigTitle}>
            Week by week.
          </h2>
          <p className={t.weeksNow} aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.35, ease: OUT_EASE }}
              >
                {WEEKS[active].label}
              </motion.span>
            </AnimatePresence>
          </p>
          <p className={t.headNote}>{WEEKS_NOTE}</p>
          <div className={t.weeksCtas}>
            <BookCta />
            <a className={s.ctaGhost} href="/check">
              <Roll>Check my page</Roll>
              <ArrowRight />
            </a>
          </div>
        </div>

        <div ref={wrap} className={t.weeksWrap}>
          <span className={t.weeksRail} aria-hidden="true">
            <motion.span className={t.weeksFill} style={{ scaleY: reduce ? 1 : fill }} />
          </span>
          <ol className={t.weeks}>
            {WEEKS.map((w, i) => (
              <WeekItem key={w.label} w={w} i={i} active={active} onActive={setActive} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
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
      {items.map((item) => (
        <li key={item}>{item}</li>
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
            {TOOLS.map((item) => (
              <li key={item}>{item}</li>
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
