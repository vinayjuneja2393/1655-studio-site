"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FAQ } from "./faq";
import s from "./site.module.css";

/** Accordion row. The answer stays in the HTML while closed (inert, not removed) so crawlers still read it. */
function FaqItem({ index, q, a }: { index: number; q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;
  return (
    <div className={s.faqItem} data-open={open}>
      <h3 className={s.faqH}>
        <button
          id={`${id}-q`}
          type="button"
          className={s.faqQ}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{q}</span>
          <span className={s.faqIcon} aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className={s.faqPanel} inert={!open}>
        <div className={s.faqPanelInner}>
          <div className={s.faqA}>
            {a.split("\n\n").map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The first three questions show; the rest stay in the HTML (inert) until "More questions" opens them. */
const FAQ_SHOWN = 3;

export function FaqList() {
  const [all, setAll] = useState(false);
  const opened = useRef(false);
  useEffect(() => {
    if (all && opened.current) document.getElementById(`faq-${FAQ_SHOWN}-q`)?.focus({ preventScroll: true });
  }, [all]);
  const rest = FAQ.length - FAQ_SHOWN;
  return (
    <>
      <div className={s.faq}>
        {FAQ.slice(0, FAQ_SHOWN).map((f, i) => (
          <FaqItem key={f.q} index={i} q={f.q} a={f.a} />
        ))}
        <div id="faq-more" className={s.faqMore} data-open={all} inert={!all}>
          <div className={s.faqMoreInner}>
            {FAQ.slice(FAQ_SHOWN).map((f, i) => (
              <div key={f.q} className={s.faqMoreItem} style={{ "--i": i } as CSSProperties}>
                <FaqItem index={i + FAQ_SHOWN} q={f.q} a={f.a} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        className={s.faqToggle}
        aria-expanded={all}
        aria-controls="faq-more"
        onClick={() => {
          opened.current = true;
          setAll((v) => !v);
        }}
      >
        {all ? "Show fewer" : `${rest} more questions`}
        <span className={s.faqIcon} data-open={all} aria-hidden="true" />
      </button>
    </>
  );
}
