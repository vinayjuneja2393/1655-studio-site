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

function BuyerStory({ checkout = false }: { checkout?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.12 });
  const [replay, setReplay] = useState(0);
  const title = checkout ? "With 1655" : "Today";
  return (
    <article ref={ref} className={t.story} data-checkout={checkout || undefined} data-play={visible || undefined}>
      <div className={t.storyBar}>
        <h3>{title}</h3>
        <button type="button" onClick={() => setReplay(n => n + 1)} aria-label={`Replay animation for ${title}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
          </svg>
          Replay
        </button>
      </div>
      <div key={replay} className={t.scene}>
        {checkout ? (
          <>
            <p>11:42 PM · Your bio link</p>
            <h4>One tap to the offer.</h4>
            <ul className={t.receipt}>
              <li>Six weeks of coaching <b>$1,200</b></li>
              <li>Weekly calls + a personal plan</li>
            </ul>
            <div className={t.stamp}>
              <svg width="30" height="30" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="14" cy="14" r="14" fill="currentColor" />
                <path d="m7 14 5 5 9-10" stroke="var(--yellow)" strokeWidth="3" />
              </svg>
              Paid
            </div>
            <p>11:45 PM · Welcome email sent</p>
          </>
        ) : (
          <>
            <p>11:42 PM · Your inbox</p>
            <h4>Nine links. One DM.</h4>
            <div className={t.message}>Hey! How much is coaching?</div>
            <div className={t.reply}>Just saw this! It’s $1,200 for six weeks.</div>
            <p>8:16 AM · Seen</p>
          </>
        )}
      </div>
    </article>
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

/* ---------- Pricing: three panels whose rows line up across them. Main Stage is the pink one. ---------- */

/** Plan copy marks the words that matter with **double asterisks**; on the page they turn bold. */
const bold = (text: string) => text.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

export function Pricing({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="pricing" className={s.list} data-surface={surface} aria-labelledby="pricing-title">
      <p className={s.listTitle}>Pricing</p>
      <div className={t.sectionHead}>
        <h2 id="pricing-title" className={t.bigTitle}>
          Pick how far you want <Mark kind="underline">to go.</Mark>
        </h2>
        <p className={t.headNote}>Fixed prices in US dollars. We shape the details on a free call around what you sell.</p>
      </div>
      <div className={t.plans}>
        {PLANS.map((p) => (
          <article key={p.name} className={t.plan} data-main={p.main || undefined} aria-labelledby={`plan-${p.name}`}>
            <div>
              <h3 id={`plan-${p.name}`} className={t.planName}>
                {p.name}
              </h3>
              <p className={t.planLine}>{p.line}</p>
            </div>
            <div className={t.planPriceBlock}>
              <p className={t.planPrice}>
                <span className={s.visuallyHidden}>Founder price </span>
                {money(p.founder)}
                <s className={t.planWas}>
                  <span className={s.visuallyHidden}>, usual price </span>
                  {money(p.price)}
                </s>
              </p>
              <div className={t.planFounder}>
                <InfoTip label="Founder rate, 25% off">{FOUNDER_NOTE}</InfoTip>
              </div>
            </div>
            <p className={t.planTime}>{p.time}</p>
            <div>
              {p.base && <p className={t.planBase}>Everything in {p.base}, plus:</p>}
              <ul className={t.planList}>
                {p.get.map((x) => (
                  <li key={x}>{bold(x)}</li>
                ))}
              </ul>
              {p.ai && (
                <>
                  <p className={t.planGroup}>AI tools, set up free</p>
                  <ul className={t.planList}>
                    {p.ai.map((x) => (
                      <li key={x}>{bold(x)}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div className={t.planCare}>
              <InfoTip
                label={
                  <span>
                    <b>{months(p.care)} of Care</b> free after launch
                  </span>
                }
              >
                {CARE.text}
              </InfoTip>
              <p className={t.planCareThen}>Then {money(CARE.price)} a month, only if you want to keep it.</p>
            </div>
            <div className={t.planCta}>
              {p.main ? (
                <BookCta className={t.mainCta} />
              ) : (
                <a className={s.ctaGhost} href={CAL_URL} target="_blank" rel="noopener noreferrer">
                  <Roll>{BOOK_LABEL}</Roll>
                  <ArrowRight />
                </a>
              )}
            </div>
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
