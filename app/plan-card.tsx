"use client";

import { useState } from "react";
import { FIRST_FIVE, money, type Addon, type Plan } from "./home-data";
import { BOOK_LABEL, CAL_URL, EMAIL } from "./links";
import t from "./studio.module.css";
import { TickList } from "./tick-list";
import { Arrow, Roll } from "./ui";

/** How many of each add-on are ticked. 0 or missing means not ticked. */
type Picks = Record<string, number>;

/**
 * One plan as a pricing card. The add-ons sit right under the price, apart from what's included, so the
 * visitor sees the price move as they tick. While the first-5 offer runs, one platform setup costs nothing:
 * the card shows what they pay and, crossed out, the real price.
 */
export function PlanCard({ plan }: { plan: Plan }) {
  const [picks, setPicks] = useState<Picks>({});
  const count = (a: Addon) => picks[a.id] ?? 0;

  const real = plan.price + plan.addons.reduce((sum, a) => sum + a.add * count(a), 0);
  const free = FIRST_FIVE.open ? plan.addons.find((a) => a.id === FIRST_FIVE.freeAddon && count(a) > 0) : undefined;
  const pays = real - (free?.add ?? 0);
  const picked = plan.addons.filter((a) => count(a) > 0);

  // The booking form and the email both open with the plan and the ticks already written in.
  const summary = [plan.name, ...picked.map((a) => (count(a) > 1 ? `${count(a)} x ${a.name}` : a.name))].join(" + ");
  const book = `${CAL_URL}?notes=${encodeURIComponent(`Plan: ${summary}`)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(summary)}`;

  const label = picked.length === 0 ? "Early investment starts at" : free ? "Your price as one of the first 5" : "Your price";
  const id = plan.name.toLowerCase();

  return (
    <article id={id} className={t.offer} data-tone={id} aria-labelledby={`plan-${id}`}>
      <h3 id={`plan-${id}`} className={t.planName}>
        {plan.name}
      </h3>
      <p className={t.planTagline}>{plan.tagline}</p>
      <p className={t.offerLine}>{plan.line}</p>

      <div className={t.planPrice} aria-live="polite" aria-atomic="true">
        <p className={t.offerLabel}>{label}</p>
        <p className={t.offerPrice}>
          {money(pays)}
          {free && (
            <small>
              real price <s>{money(real)}</s>
            </small>
          )}
        </p>
      </div>

      <fieldset className={t.adds}>
        <legend>Add these if you need them</legend>
        {plan.addons.map((a) => (
          <div key={a.id} className={t.add} data-on={count(a) > 0}>
            <label>
              <input
                type="checkbox"
                checked={count(a) > 0}
                onChange={(e) => setPicks((p) => ({ ...p, [a.id]: e.target.checked ? 1 : 0 }))}
              />
              <span>
                <b>{a.name}</b>
                {FIRST_FIVE.open && a.id === FIRST_FIVE.freeAddon && (
                  <em>{a.max ? "1 free for the first 5 clients" : "Free for the first 5 clients"}</em>
                )}
                <span>{a.what}</span>
              </span>
            </label>
            {a.max && count(a) > 0 && (
              <div className={t.howMany} role="radiogroup" aria-label={`How many: ${a.name}`}>
                {Array.from({ length: a.max }, (_, i) => i + 1).map((n) => (
                  <label key={n}>
                    <input
                      type="radio"
                      name={`${id}-${a.id}`}
                      checked={count(a) === n}
                      onChange={() => setPicks((p) => ({ ...p, [a.id]: n }))}
                    />
                    <span>{n}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </fieldset>

      <div className={t.offerActions}>
        <a className={t.offerBtn} href={book} target="_blank" rel="noopener noreferrer" aria-label={`${BOOK_LABEL} about ${plan.name}`}>
          <Roll>{BOOK_LABEL}</Roll>
          <Arrow />
        </a>
        <a className={t.offerContact} href={mail}>
          Contact me
        </a>
      </div>
      <TickList items={plan.get} lead={plan.lead} />
    </article>
  );
}
