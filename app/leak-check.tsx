"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { CAL_URL } from "./links";
import s from "./site.module.css";
import { Arrow, PageHero, Roll, fade } from "./ui";

type Answer = "yes" | "no" | "unsure";

const ANSWERS: { value: Answer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

// Ordered along the buyer's path: post → bio link → page → offer → proof → checkout → follow-up.
const QUESTIONS = [
  {
    q: "Does your bio link go to a page you own, not a Linktree, Stan or “DM me”?",
    leak: "Rented link",
    why: "You don’t control what buyers see after the tap.",
  },
  {
    q: "Does that page push one main next step, not a menu of six links?",
    leak: "Link menu",
    why: "Too many choices, so they pick none.",
  },
  {
    q: "Would a stranger get who you help, and the result they’ll get, within five seconds?",
    leak: "Fuzzy promise",
    why: "They bounce before they scroll.",
  },
  {
    q: "Does your main offer have a name and a price people can see, even “from $X”?",
    leak: "Hidden offer",
    why: "“DM for price” loses the quiet buyers.",
  },
  {
    q: "Is a real client result, with a number, a name or a face, visible before the first button?",
    leak: "Buried proof",
    why: "They don’t believe it yet, so they don’t click.",
  },
  {
    q: "Can someone buy or book without waiting for you to reply?",
    leak: "DM bottleneck",
    why: "The sale only happens when you’re online.",
  },
  {
    q: "If they’re not ready today, do you catch their email and follow up automatically?",
    leak: "No follow-up",
    why: "“Maybe later” quietly turns into never.",
  },
  {
    q: "If you doubled your price tomorrow, would your page still look worth it?",
    leak: "Looks cheap",
    why: "The page is underselling your offer.",
  },
];

function verdict(score: number) {
  if (score === QUESTIONS.length) return "Tight. Most creators can’t say that.";
  if (score >= 6) return "A couple of leaks. Quick to fix.";
  if (score >= 3) return "You’re losing buyers between your content and your checkout.";
  return "Your content sells. Your link leaks.";
}

const pad = (n: number) => String(n).padStart(2, "0");

function Question({
  index,
  value,
  onAnswer,
  setRef,
}: {
  index: number;
  value?: Answer;
  onAnswer: (a: Answer) => void;
  setRef: (el: HTMLDivElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  // 0.5 is the moment this question sits in the middle of the viewport: the lens is sharpest there.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.9, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [0.25, 1, 1, 0.25]);
  const { q, leak, why } = QUESTIONS[index];
  const leaked = value === "no" || value === "unsure";

  return (
    <motion.div
      role="group"
      aria-labelledby={`q${index + 1}-text`}
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      id={`q${index + 1}`}
      className={s.question}
      style={reduce ? undefined : { scale, opacity }}
    >
      <span className={s.qNumber} aria-hidden="true">
        {pad(index + 1)}
      </span>
      <div className={s.qBody}>
        <p id={`q${index + 1}-text`} className={s.qText}>
          <span className={s.visuallyHidden}>Question {index + 1} of {QUESTIONS.length}: </span>
          {q}
        </p>
        <div className={s.qAnswers}>
          {ANSWERS.map((a) => (
            <button
              key={a.value}
              type="button"
              className={s.qAnswer}
              aria-pressed={value === a.value}
              onClick={() => onAnswer(a.value)}
            >
              {a.label}
            </button>
          ))}
        </div>
        <p className={s.qVerdict} aria-live="polite">
          {value === "yes" && <span className={s.qSolid}>Solid.</span>}
          {leaked && (
            <>
              <span className={s.pinkText}>Leak: {leak}.</span> {why}
            </>
          )}
        </p>
      </div>
    </motion.div>
  );
}

export function LeakCheckMain() {
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<(Answer | undefined)[]>(() => QUESTIONS.map(() => undefined));
  // Mirrors state so two quick taps both build on the latest answers, not a stale render.
  const answersRef = useRef(answers);
  const questionEls = useRef<(HTMLDivElement | null)[]>([]);
  const resultEl = useRef<HTMLElement | null>(null);

  const answered = answers.filter(Boolean).length;
  const done = answered === QUESTIONS.length;
  const score = answers.filter((a) => a === "yes").length;
  const leaks = QUESTIONS.filter((_, i) => answers[i] && answers[i] !== "yes");
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  const answer = (i: number, a: Answer) => {
    const next = answersRef.current.map((v, k) => (k === i ? a : v));
    answersRef.current = next;
    setAnswers(next);
    const nextOpen = next.findIndex((v, k) => k > i && !v);
    const target = nextOpen === -1 ? (next.every(Boolean) ? resultEl.current : null) : questionEls.current[nextOpen];
    if (target) {
      // A short beat so the pressed state and the leak line register before the page moves.
      setTimeout(() => target.scrollIntoView({ behavior, block: nextOpen === -1 ? "start" : "center" }), 280);
    }
  };

  const restart = () => {
    const empty = QUESTIONS.map(() => undefined);
    answersRef.current = empty;
    setAnswers(empty);
    questionEls.current[0]?.scrollIntoView({ behavior, block: "center" });
  };

  return (
    <main>
      <PageHero
        lines={[{ text: "Leak" }, { text: "check.", pink: true }]}
        lede="Eight questions about the path from your post to your checkout. It takes a minute. Every “No” is a place buyers drop off."
      >
        <motion.a className={s.cta} href="#q1" {...fade(0.45)}>
          <Roll>Start the check</Roll>
          <span className={`${s.ctaIcon} ${s.ctaIconDown}`}>
            <Arrow />
          </span>
        </motion.a>
      </PageHero>

      <section className={s.check} aria-label="Leak check questions">
        <div className={s.checkList}>
          {QUESTIONS.map((_, i) => (
            <Question
              key={i}
              index={i}
              value={answers[i]}
              onAnswer={(a) => answer(i, a)}
              setRef={(el) => {
                questionEls.current[i] = el;
              }}
            />
          ))}
        </div>

        <div className={s.ruler} aria-hidden="true">
          <div className={s.rulerTrack}>
            {QUESTIONS.map((_, i) => (
              <span key={i} className={`${s.rulerTick} ${answers[i] ? s.rulerTickOn : ""}`}>
                {pad(i + 1)}
              </span>
            ))}
          </div>
          <span className={s.rulerCount}>
            {answered}/{QUESTIONS.length}
          </span>
        </div>
      </section>

      <section
        ref={resultEl}
        id="result"
        className={`${s.list} ${s.result}`}
        aria-labelledby="result-title"
      >
        <h2 id="result-title" className={s.listTitle}>
          Your result
        </h2>

        {done ? (
          <>
            <p className={s.resultScore}>
              {score}
              <span className={s.resultOf}>/{QUESTIONS.length}</span>
            </p>
            <p className={s.resultVerdict} role="status">
              {verdict(score)}
            </p>

            {leaks.length > 0 && (
              <div className={s.rows}>
                {leaks.map((l) => (
                  <div key={l.leak} className={s.rowStatic}>
                    <span className={s.rowLabel}>{l.leak}</span>
                    <span className={s.rowDetail}>{l.why}</span>
                    <span />
                  </div>
                ))}
              </div>
            )}

            <div className={s.resultActions}>
              <a className={s.cta} href={CAL_URL} target="_blank" rel="noopener noreferrer">
                <Roll>{leaks.length ? "Fix my leaks" : "Book a call"}</Roll>
                <span className={s.ctaIcon}>
                  <Arrow />
                </span>
              </a>
              <button type="button" className={s.textBtn} onClick={restart}>
                Start over
              </button>
            </div>
          </>
        ) : (
          <p className={s.resultPending}>
            Answer all {QUESTIONS.length} to see your score. {QUESTIONS.length - answered} to go.
          </p>
        )}
      </section>
    </main>
  );
}
