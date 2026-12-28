import type { CSSProperties } from "react";
import { CARE, CONCEPTS, EXACT_NOTE, FIRST_FIVE_OPEN, FIRST_NOTE, PLANS, money } from "./home-data";
import home from "./home.module.css";
import { PlanCard } from "./plan-card";
import { OFFERS } from "./services-data";
import s from "./site.module.css";
import { StartSmall } from "./start-small";
import t from "./studio.module.css";
import { Arrow, type Surface } from "./ui";

/** A hand-drawn-looking arrow between two steps. Points right; CSS turns it down on narrow screens. */
export function SketchArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 24" fill="none" aria-hidden="true">
      <path d="M2 15C16 4 40 3 58 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 5.5L58.5 12.2 49.5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Services: rows that flood white on hover or focus; the whole row is a link ---------- */

export function Services({ title = "Services", surface }: { title?: string; surface?: Surface }) {
  return (
    <section id="services" className={s.list} data-surface={surface} aria-labelledby="services-title">
      <h2 id="services-title" className={s.listTitle}>
        {title}
      </h2>
      <div className={s.outcomes}>
        {OFFERS.map((o) => (
          <article key={o.name} className={`${s.outcome} ${t.serviceRow}`}>
            <span className={s.outcomeFill} aria-hidden="true" />
            <div>
              <h3 className={t.serviceName}>
                <a className={t.serviceLink} href={o.href}>
                  {o.name}
                </a>
              </h3>
            </div>
            <p className={s.outcomeText}>{o.short}</p>
            <div className={s.outcomeSide}>
              <ul className={s.outcomeIncludes}>
                {o.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <span className={s.outcomeLink} aria-hidden="true">
                {o.price ?? "See what’s included"}
                <Arrow />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Pricing: a card each for Build and Grow, with add-ons to tick inside, then the Sprint and maintenance. ---------- */

export function Pricing() {
  return (
    <section id="pricing" className={`${home.band} ${home.joined}`} data-tone="cream" aria-labelledby="pricing-title">
      <h2 id="pricing-title" className={home.title}>
        Build it. Then grow it.
      </h2>
      <p className={t.pricingNote}>
        {FIRST_NOTE} {EXACT_NOTE}
      </p>

      <div className={`${t.offers} ${t.plans}`}>
        {PLANS.map((p) => (
          <PlanCard key={p.name} plan={p} />
        ))}
      </div>

      <div className={home.also}>
        <StartSmall />
        <article id="maintenance" aria-labelledby="offer-care">
          <h3 id="offer-care">
            {CARE.name} <span>{money(CARE.price)} a month</span>
          </h3>
          <p>
            {CARE.text} {CARE.note}
            {FIRST_FIVE_OPEN && " The first month is free for the first 5 clients."}
          </p>
        </article>
      </div>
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
        <h3 className={t.conceptName}>{c.name}</h3>
        <p className={t.conceptWho}>
          Concept for a {c.who.toLowerCase()}
        </p>
        <p className={t.conceptBrief}>{c.brief}</p>
      </div>
    </article>
  );
}
