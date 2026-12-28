"use client";

import { useState } from "react";
import { FIRST_FIVE_OPEN, addonLabel, addonPrice, money, type Plan } from "./home-data";
import { BOOK_LABEL, CAL_URL, EMAIL, whatsapp } from "./links";
import t from "./studio.module.css";
import { TickList } from "./tick-list";
import { Arrow, Roll } from "./ui";

/**
 * One plan as a pricing card: the starting price and what's included, then the add-ons to tick, then the total.
 * The total sits right under the boxes, so the visitor sees it move. While the first-5 offer runs, it shows what
 * they pay and, crossed out, the real price.
 */
export function PlanCard({ plan }: { plan: Plan }) {
  const [ticked, setTicked] = useState<string[]>([]);
  const picked = plan.addons.filter((a) => ticked.includes(a.id));

  const pays = plan.price + picked.reduce((sum, a) => sum + addonPrice(a), 0);
  const real = plan.price + picked.reduce((sum, a) => sum + a.add, 0);

  // The booking form, the email and the WhatsApp chat all open with the plan and the ticks already written in.
  const summary = [plan.name, ...picked.map((a) => a.name)].join(" + ");
  const book = `${CAL_URL}?notes=${encodeURIComponent(`Plan: ${summary}`)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(summary)}`;
  const chat = whatsapp(`Hi Vinay, I have a question about ${summary}.`);
  const id = plan.name.toLowerCase();

  const bookButton = (label: string) => (
    <a className={t.offerBtn} href={book} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Roll>{BOOK_LABEL}</Roll>
      <Arrow />
    </a>
  );

  return (
    <article id={id} className={t.offer} data-tone={id} aria-labelledby={`plan-${id}`}>
      <h3 id={`plan-${id}`} className={t.planName}>
        {plan.name}
      </h3>
      <p className={t.planTagline}>{plan.tagline}</p>
      <p className={t.offerLine}>{plan.line}</p>
      <p className={t.offerLabel}>Early investment starts at</p>
      <p className={t.offerPrice}>{money(plan.price)}</p>
      <div className={t.offerActions}>
        {bookButton(`${BOOK_LABEL} about ${plan.name}`)}
        <p className={t.offerAsk}>
          Or ask me on{" "}
          <a className={t.offerContact} href={chat} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{" "}
          or by{" "}
          <a className={t.offerContact} href={mail}>
            email
          </a>
        </p>
      </div>

      <TickList items={plan.get} lead={plan.lead} />

      <fieldset className={t.adds}>
        <legend>Add these if you need them</legend>
        {plan.addons.map((a) => (
          <label key={a.id} className={t.add}>
            <input
              type="checkbox"
              checked={ticked.includes(a.id)}
              onChange={(e) => setTicked((all) => (e.target.checked ? [...all, a.id] : all.filter((x) => x !== a.id)))}
            />
            <span>
              <span className={t.addHead}>
                <b>{a.name}</b>
                <strong>{addonLabel(a)}</strong>
              </span>
              <span>{a.what}</span>
              {FIRST_FIVE_OPEN && a.freeNote && <em>{a.freeNote}</em>}
            </span>
          </label>
        ))}
      </fieldset>

      <div className={t.total}>
        <div aria-live="polite" aria-atomic="true">
          <p>{real > pays ? "Your total as one of the first 5" : "Your total"}</p>
          <p className={t.totalPrice}>
            <span>{money(pays)}</span>
            {real > pays && (
              <small>
                real price <s>{money(real)}</s>
              </small>
            )}
          </p>
        </div>
        {bookButton(`${BOOK_LABEL} about ${summary}`)}
      </div>
    </article>
  );
}
