"use client";

import {
  AnimatePresence,
  motion,
  type Variants,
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
import { CARE, CONCEPTS, FOUNDER_NOTE, PLANS, TOOLS, WEEKS, WEEKS_NOTE, money, months } from "./home-data";
import { InfoTip } from "./info-tip";
import { BOOK_LABEL, CAL_URL } from "./links";
import { Mark } from "./mark";
import { SERVICES, serviceHref } from "./services-data";
import s from "./site.module.css";
import { StartSmall } from "./start-small";
import t from "./studio.module.css";
import { Arrow, ArrowRight, OUT_EASE, Roll, type Surface } from "./ui";

export const pad = (n: number) => String(n).padStart(2, "0");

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

/** A hand-drawn-looking arrow between two steps. Points right; CSS turns it down on narrow screens. */
export function SketchArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 24" fill="none" aria-hidden="true">
      <path d="M2 15C16 4 40 3 58 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 5.5L58.5 12.2 49.5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- What changes: the moment after the bio-link tap, today and with 1655 ---------- */

const sceneStep: Variants = {
  waiting: { opacity: 0, y: 14, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.36, ease: OUT_EASE } },
};

const stampStep: Variants = {
  waiting: { opacity: 0, scale: 1.35, rotate: 10 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", duration: 0.42, bounce: 0.18 } },
};

function BuyerStory({ checkout = false }: { checkout?: boolean }) {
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
      <motion.article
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
        <motion.div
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
              <motion.ul variants={sceneStep} className={t.receipt}>
                <li>Six weeks of coaching <b>$1,200</b></li>
                <li>Weekly calls + a personal plan</li>
              </motion.ul>
              <motion.div variants={stampStep} className={t.stamp}>
                <svg width="30" height="30" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <circle cx="14" cy="14" r="14" fill="currentColor" />
                  <path d="m7 14 5 5 9-10" stroke="var(--pink)" strokeWidth="3" />
                </svg>
                Paid
              </motion.div>
              <motion.p variants={sceneStep}>11:45 PM · Welcome email sent</motion.p>
            </>
          ) : (
            <>
              <p>11:42 PM · Your inbox</p>
              <h4>Nine links. One DM.</h4>
              <motion.div variants={sceneStep} className={t.message}>Hey! How much is coaching?</motion.div>
              <motion.div variants={sceneStep} className={t.reply}>Just saw this! It’s $1,200 for six weeks.</motion.div>
              <motion.p variants={sceneStep}>8:16 AM · Seen</motion.p>
            </>
          )}
        </motion.div>
      </motion.article>
    </div>
  );
}

export function HowIHelp({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="how-i-help" className={s.list} data-surface={surface} aria-labelledby="help-title">
      <p className={s.listTitle}>What changes</p>
      <div className={t.sectionHead}>
        <h2 id="help-title" className={t.bigTitle}>
          From <Mark kind="strike">“DM me”</Mark> to <Mark kind="circle" delay={0.35}>paid.</Mark>
        </h2>
        <p className={t.headNote}>
          Imagine someone finds your coaching offer at 11:42 PM. Give them the price, the details and a way to pay while they’re still interested.
        </p>
      </div>
      <div className={t.stories}>
        <BuyerStory />
        <BuyerStory checkout />
      </div>
    </section>
  );
}

/* ---------- Services: rows that flood white on hover or focus; the whole row opens the service page ---------- */

export function Services({ title = "Services", surface }: { title?: string; surface?: Surface }) {
  return (
    <section id="services" className={s.list} data-surface={surface} aria-labelledby="services-title">
      <h2 id="services-title" className={s.listTitle}>
        {title}
      </h2>
      <div className={s.outcomes}>
        {SERVICES.map((sv, i) => (
          <article key={sv.slug} className={`${s.outcome} ${t.serviceRow}`}>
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
          </article>
        ))}
      </div>
      <p className={s.sectionNote}>
        Every plan is built from these. <a href="/#pricing">See pricing</a>
      </p>
    </section>
  );
}

/* Compare the scope, fee and timeline before opening a detailed list. */
const bold = (text: string) => text.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

export function Pricing({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="pricing" className={s.list} data-surface={surface} aria-labelledby="pricing-title">
      <h2 id="pricing-title" className={`${t.bigTitle} ${t.pricingTitle}`}>
        Plans &amp; <Mark kind="underline">pricing.</Mark>
      </h2>
      <p className={t.pricingNote}>Fixed prices in USD. {FOUNDER_NOTE}</p>
      <div className={t.plans}>
        {PLANS.map((p, index) => (
          <article key={p.name} className={t.plan} data-featured={p.main} aria-labelledby={`plan-${index}`}>
            <h3 id={`plan-${index}`} className={t.planName}>
              {p.name}
              <svg width="44" height="42" viewBox="0 0 44 42" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" aria-hidden="true">
                {Array.from({ length: index + 1 }, (_, n) => (
                  <path key={n} transform={`translate(0 ${(index - 2 * n) * 4.5})`}
                    d="M2 21 22 11 42 21 22 31Z" fill={n === index ? "var(--stack-top)" : "var(--card)"} />
                ))}
              </svg>
            </h3>
            <p className={t.planPrice}>
              <span className={s.visuallyHidden}>Founder price </span>{money(p.founder)}
              <s><span className={s.visuallyHidden}>Regular price </span>{money(p.price)}</s>
            </p>
            <p className={t.planLine}>{p.line}</p>
            <p className={t.planTime}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" aria-hidden="true">
                <circle cx="10" cy="10" r="8" /><path d="M10 5v5l3 2" />
              </svg>
              {p.time}
            </p>
            <a className={t.planBook} href={CAL_URL} target="_blank" rel="noopener noreferrer" aria-label={`${BOOK_LABEL} for ${p.name}`}>
              <Roll>{BOOK_LABEL}</Roll><Arrow />
            </a>
            <details className={t.planScope}>
              <summary>
                <span>What’s included<span className={s.visuallyHidden}> in {p.name}</span></span>
                <span className={t.planToggle} aria-hidden="true" />
              </summary>
              <div className={t.planBody}>
                {p.base && <h4>Everything in {p.base}, plus</h4>}
                <ul className={t.planList}>
                  {p.get.map(x => <li key={x}><span>{bold(x)}</span></li>)}
                </ul>
                {p.ai && (
                  <>
                    <h4>AI tools, set up free</h4>
                    <ul className={t.planList}>
                      {p.ai.map(x => <li key={x}><span>{bold(x)}</span></li>)}
                    </ul>
                  </>
                )}
                <div className={t.planCare}>
                  <InfoTip label={<b>{months(p.care)} of Care free after launch</b>}>{CARE.text}</InfoTip>
                  <p>Then {money(CARE.price)} a month, only if you want to keep it.</p>
                </div>
              </div>
            </details>
          </article>
        ))}
      </div>
      <StartSmall />
    </section>
  );
}

/* ---------- Work: concept builds. Hovering a card scrolls the page inside the frame. ---------- */

type Concept = (typeof CONCEPTS)[number];

export function ConceptCard({ c, i }: { c: Concept; i: number }) {
  const style = { "--m-bg": c.mock.bg, "--m-ink": c.mock.ink, "--m-accent": c.mock.accent } as CSSProperties;
  return (
    <article className={t.concept}>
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
    </article>
  );
}

export function Work({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="work" className={s.list} data-surface={surface} aria-labelledby="work-title">
      <p className={s.listTitle}>Work</p>
      <div className={t.sectionHead}>
        <h2 id="work-title" className={t.bigTitle}>
          Two pages I’d build <Mark kind="underline">for you.</Mark>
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
            Week by <Mark kind="underline">week.</Mark>
          </h2>
          <p className={t.weeksNow} aria-hidden="true">
            {/* "wait": the old step leaves before the new one arrives, so two labels never overlap. */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active}
                initial={{ opacity: 0, y: "30%", filter: "blur(4px)" }}
                animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                exit={{ opacity: 0, y: "-20%", filter: "blur(4px)", transition: { duration: 0.14, ease: OUT_EASE } }}
                transition={{ duration: 0.24, ease: OUT_EASE }}
              >
                {WEEKS[active].label}
              </motion.span>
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
              <motion.span className={t.weeksFill} style={{ scaleY: reduce ? 1 : fill }} />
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

export function Tools({ surface }: { surface?: Surface } = {}) {
  const reduce = useReducedMotion();
  return (
    <section className={`${s.list} ${s.toolsSection}`} data-surface={surface} aria-labelledby="tools-title">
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
