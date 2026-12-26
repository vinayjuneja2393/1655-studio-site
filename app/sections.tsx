import type { CSSProperties } from "react";
import { BuyerStory } from "./buyer-story";
import { COACH_PAGE } from "./coach-page-data";
import { ADDONS, ADDONS_NOTE, CARE, CONCEPTS, EARLY_NOTE, EXACT_NOTE, LIVE_IN, PLAN, STARTS_AT, TOOLS, money } from "./home-data";
import { BOOK_LABEL, CAL_URL, EMAIL } from "./links";
import { Mark } from "./mark";
import { SERVICES, serviceHref } from "./services-data";
import s from "./site.module.css";
import { StartSmall } from "./start-small";
import t from "./studio.module.css";
import { Arrow, Roll, type Surface } from "./ui";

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
        {SERVICES.map((sv) => (
          <article key={sv.slug} className={`${s.outcome} ${t.serviceRow}`}>
            <span className={s.outcomeFill} aria-hidden="true" />
            <div>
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
        Coach who needs the whole site? <a href={COACH_PAGE.path}>See websites for coaches</a>
      </p>
    </section>
  );
}

/* ---------- Pricing: one plan told as results, the add-ons, then monthly maintenance and the teardown ---------- */

export function Pricing({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="pricing" className={s.list} data-surface={surface} aria-labelledby="pricing-title">
      <p className={s.listTitle}>Pricing</p>
      <h2 id="pricing-title" className={`${t.bigTitle} ${t.pricingTitle}`}>
        Let’s get your <Mark kind="underline">base ready.</Mark>
      </h2>
      <p className={t.pricingNote}>{PLAN.line}</p>

      <div className={t.base}>
        <div className={t.baseAside}>
          <p className={t.basePrice}>{STARTS_AT}.</p>
          <p className={t.baseText}>
            {EARLY_NOTE} {EXACT_NOTE}
          </p>
          <p className={t.baseTime}>Live in {LIVE_IN}</p>
          <div className={t.baseActions}>
            <a className={t.planBook} href={CAL_URL} target="_blank" rel="noopener noreferrer">
              <Roll>{BOOK_LABEL}</Roll>
              <Arrow />
            </a>
            <a className={t.baseContact} href={`mailto:${EMAIL}`}>
              Contact me
            </a>
          </div>
        </div>
        <div>
          <ul className={t.baseList}>
            {PLAN.get.map((x) => (
              <li key={x.outcome}>
                <h3>{x.outcome}</h3>
                <p>{x.what}</p>
              </li>
            ))}
          </ul>
          <p className={t.baseFree}>
            <b>Free with it:</b> {PLAN.free.join(", ")}.
          </p>
        </div>
      </div>

      <div className={t.addons}>
        <h3 className={t.addonsTitle}>Add these when you’re ready to grow.</h3>
        <ul className={t.addonsList}>
          {ADDONS.map((x) => (
            <li key={x.name}>
              <h4>{x.outcome}</h4>
              <p>{x.what}</p>
            </li>
          ))}
        </ul>
        <p className={t.addonsNote}>{ADDONS_NOTE}</p>
      </div>

      <div className={t.monthly}>
        <h3 className={t.smallTitle}>
          {CARE.name}{" "}
          <span>
            {money(CARE.price)} <small>a month</small>
          </span>
        </h3>
        <p className={t.smallWhat}>
          {CARE.text} {CARE.note}
        </p>
      </div>
      <StartSmall />
    </section>
  );
}

/* ---------- Work: concept builds. Hovering a card scrolls the page inside the frame. ---------- */

type Concept = (typeof CONCEPTS)[number];

export function ConceptCard({ c }: { c: Concept }) {
  const style = { "--m-bg": c.mock.bg, "--m-ink": c.mock.ink, "--m-accent": c.mock.accent } as CSSProperties;
  return (
    <article className={t.concept}>
      <div className={t.mock} style={style} aria-hidden="true">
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
        <p className={t.conceptNum}>Concept</p>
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
        {CONCEPTS.map((c) => (
          <ConceptCard key={c.name} c={c} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Works with ---------- */

function MarqueeRow({ items }: { items: string[] }) {
  const list = (hidden: boolean) => (
    <ul className={s.marqueeList} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );

  return (
    <div className={s.vRow}>
      <div className={s.vTrack}>
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

export function Tools({ surface }: { surface?: Surface } = {}) {
  return (
    <section className={`${s.list} ${s.toolsSection}`} data-surface={surface} aria-labelledby="tools-title">
      <h2 id="tools-title" className={s.listTitle}>
        Works with
      </h2>
      <div className={s.marquee}>
        <MarqueeRow items={TOOLS} />
      </div>
    </section>
  );
}
