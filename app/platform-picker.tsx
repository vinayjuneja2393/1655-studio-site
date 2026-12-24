"use client";

import { useRef, useState } from "react";
import { PLATFORMS, QUESTIONS, caution, rank, reasons, type Picks } from "./picker-data";
import s from "./site.module.css";
import t from "./studio.module.css";
import k from "./tools.module.css";
import { BookCta, pad } from "./ui";

/** Five questions on the left, the four platforms re-ranking on the right with every answer, then the winner. */
export function PlatformPicker() {
  const [picks, setPicks] = useState<Picks>({});
  const result = useRef<HTMLElement>(null);
  const finished = useRef(false);

  const answered = QUESTIONS.filter((q) => picks[q.id] !== undefined).length;
  const done = answered === QUESTIONS.length;
  const order = rank(picks).map((r) => r.platform);
  const [winner, second] = order;
  const note = caution(winner.id, picks);

  const pick = (id: string, option: number) => {
    const next = { ...picks, [id]: option };
    setPicks(next);
    // The first time the last answer goes in, show the result. Later changes stay put, so people can compare.
    if (!finished.current && QUESTIONS.every((q) => next[q.id] !== undefined)) {
      finished.current = true;
      const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      setTimeout(() => result.current?.scrollIntoView({ behavior, block: "start" }), 450);
    }
  };

  const restart = () => {
    finished.current = false;
    setPicks({});
    document.getElementById("questions")?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <section id="questions" className={`${s.list} ${k.picker}`} aria-label="Questions">
        <div className={k.questions}>
          {QUESTIONS.map((q, i) => (
            <fieldset key={q.id} className={k.question}>
              <legend className={k.questionText}>
                <span className={k.questionNum}>{pad(i + 1)}</span>
                {q.q}
              </legend>
              <div className={k.options}>
                {q.options.map((o, n) => (
                  <label key={o.label} className={`${t.choice} ${k.option}`}>
                    <input
                      type="radio"
                      name={q.id}
                      className={t.choiceInput}
                      checked={picks[q.id] === n}
                      onChange={() => pick(q.id, n)}
                    />
                    <span className={`${t.choiceBox} ${k.radio}`} aria-hidden="true" />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <div className={k.standings}>
          <p className={k.standingsLabel}>{answered ? `After ${answered} of ${QUESTIONS.length} answers` : "Answer one to rank them"}</p>
          <ol className={k.ranks} data-started={answered > 0} aria-label="Ranking so far">
            {/* The list keeps one order in the page and each row slides to its place, so nothing remounts. */}
            {PLATFORMS.map((p) => {
              const place = order.findIndex((o) => o.id === p.id);
              return (
                <li
                  key={p.id}
                  className={k.rank}
                  data-first={answered > 0 && place === 0}
                  style={{ transform: `translateY(${place * 100}%)` }}
                  aria-label={answered ? `${p.name}, number ${place + 1}` : p.name}
                >
                  {p.name}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section ref={result} id="result" className={`${s.list} ${s.result}`} aria-labelledby="result-title" aria-live="polite">
        <h2 id="result-title" className={s.listTitle}>
          Your best fit
        </h2>
        {done ? (
          <>
            <p className={k.winner}>{winner.name}</p>
            <div className={s.fixCols}>
              <div>
                <p className={s.fixLabel}>Why it fits you</p>
                <ul className={k.reasons}>
                  {reasons(winner.id, picks).map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={s.fixLabel}>What it costs</p>
                <p className={s.fixText}>{winner.price}</p>
              </div>
              <div>
                <p className={s.fixLabel}>Watch out for</p>
                <p className={s.fixText}>{winner.catch}</p>
              </div>
            </div>
            {note && <p className={k.note}>{note}</p>}
            <p className={k.runnerUp}>
              <strong>Next best: {second.name}.</strong> {second.best}
            </p>
            <div className={s.resultActions}>
              <BookCta label="Get it built for you" />
              <button type="button" className={s.textBtn} onClick={restart}>
                Start over
              </button>
            </div>
          </>
        ) : (
          <p className={s.resultPending}>
            Answer all {QUESTIONS.length} to see your best fit and why. {QUESTIONS.length - answered} to go.
          </p>
        )}
      </section>
    </>
  );
}
