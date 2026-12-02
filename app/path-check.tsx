"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useInView,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CAL_URL } from "./links";
import { downloadPlan } from "./plan-pdf";
import { STEPS, verdict, type Answer } from "./path-check-data";
import s from "./site.module.css";
import { Arrow, OUT_EASE, PageHero, Roll, fade } from "./ui";

const ANSWERS: { value: Answer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Question ---------- */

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
  const opacity = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [0.2, 1, 1, 0.2]);
  const step = STEPS[index];
  const needsWork = value === "no" || value === "unsure";
  // Driven by the whole question, because the number starts clipped inside its mask and never counts as visible.
  const inView = useInView(ref, { amount: 0.5 });

  return (
    <motion.div
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      role="group"
      aria-labelledby={`q${index + 1}-text`}
      id={`q${index + 1}`}
      className={s.question}
      style={reduce ? undefined : { scale, opacity }}
    >
      <span className={s.qNumberMask} aria-hidden="true">
        <motion.span
          className={s.qNumber}
          initial={{ y: "100%" }}
          animate={{ y: inView ? "0%" : "100%" }}
          transition={{ duration: 0.6, ease: OUT_EASE }}
        >
          {pad(index + 1)}
        </motion.span>
      </span>
      <div className={s.qBody}>
        <motion.span
          className={s.qTag}
          initial={{ opacity: 0, x: -8 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
          transition={{ duration: 0.4, ease: OUT_EASE, delay: 0.05 }}
        >
          {step.tag}
        </motion.span>
        <motion.p
          id={`q${index + 1}-text`}
          className={s.qText}
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.5, ease: OUT_EASE, delay: 0.08 }}
        >
          <span className={s.visuallyHidden}>
            Question {index + 1} of {STEPS.length}:{" "}
          </span>
          {step.q}
        </motion.p>
        <div className={s.qAnswers}>
          {ANSWERS.map((a) => (
            <button
              key={a.value}
              type="button"
              className={s.qAnswer}
              aria-pressed={value === a.value}
              onClick={() => onAnswer(a.value)}
            >
              <span>{a.label}</span>
            </button>
          ))}
        </div>
        <p className={s.qVerdict} aria-live="polite">
          {value === "yes" && (
            <>
              <span className={s.qGood}>Good.</span> That part is working.
            </>
          )}
          {needsWork && (
            <>
              <span className={s.qFixLabel}>Fix:</span> {step.fix}. It’s in your plan below.
            </>
          )}
        </p>
      </div>
    </motion.div>
  );
}

/* ---------- Ruler: magnifies under the pointer, click or release to jump ---------- */

const BAR = { rest: 14, active: 28, max: 46 };
const REACH = 96; // px from the pointer where magnification fades out

function Tick({
  index,
  answered,
  active,
  pointerY,
  reduce,
  onJump,
  setRef,
}: {
  index: number;
  answered: boolean;
  active: boolean;
  pointerY: MotionValue<number>;
  reduce: boolean;
  onJump: () => void;
  setRef: (el: HTMLButtonElement | null) => void;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const base = useMotionValue(active ? BAR.active : BAR.rest);
  useEffect(() => {
    base.set(active ? BAR.active : BAR.rest);
  }, [active, base]);

  const distance = useTransform(pointerY, (y) => {
    const el = ref.current;
    if (!el || !Number.isFinite(y)) return Infinity;
    const r = el.getBoundingClientRect();
    return Math.abs(y - (r.top + r.height / 2));
  });
  const target = useTransform([distance, base], ([d, b]: number[]) => {
    if (reduce) return b;
    const t = Math.max(0, 1 - d / REACH);
    return b + (BAR.max - b) * t * t;
  });
  const width = useSpring(target, { stiffness: 520, damping: 34, mass: 0.6 });
  const labelOpacity = useTransform(distance, [0, 22, 48], [1, 0.55, 0]);

  return (
    <button
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      type="button"
      className={`${s.tick} ${answered ? s.tickDone : ""} ${active ? s.tickActive : ""}`}
      onClick={onJump}
      aria-label={`Go to question ${index + 1}: ${STEPS[index].tag}${answered ? ", answered" : ""}`}
      aria-current={active ? "step" : undefined}
    >
      <motion.span className={s.tickLabel} style={{ opacity: labelOpacity }} aria-hidden="true">
        <span className={s.tickNum}>{pad(index + 1)}</span> {STEPS[index].tag}
      </motion.span>
      <motion.span className={s.tickBar} style={{ width }} aria-hidden="true" />
    </button>
  );
}

function Ruler({
  answers,
  active,
  onJump,
}: {
  answers: (Answer | undefined)[];
  active: number;
  onJump: (i: number) => void;
}) {
  const reduce = !!useReducedMotion();
  const pointerY = useMotionValue(Number.POSITIVE_INFINITY);
  const ticks = useRef<(HTMLButtonElement | null)[]>([]);
  const scrubbing = useRef(false);
  const answered = answers.filter(Boolean).length;

  const nearest = (y: number) => {
    let best = 0;
    let bestD = Infinity;
    ticks.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.abs(y - (r.top + r.height / 2));
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };

  return (
    <div className={s.ruler}>
      <nav
        className={s.rulerTrack}
        aria-label="Questions"
        onPointerMove={(e) => pointerY.set(e.clientY)}
        onPointerLeave={() => {
          if (!scrubbing.current) pointerY.set(Number.POSITIVE_INFINITY);
        }}
        onPointerDown={(e) => {
          // Touch and pen scrub along the ruler and jump on release; mouse uses plain clicks.
          if (e.pointerType === "mouse") return;
          e.currentTarget.setPointerCapture(e.pointerId);
          scrubbing.current = true;
          pointerY.set(e.clientY);
        }}
        onPointerUp={(e) => {
          if (!scrubbing.current) return;
          scrubbing.current = false;
          pointerY.set(Number.POSITIVE_INFINITY);
          onJump(nearest(e.clientY));
        }}
        onPointerCancel={() => {
          scrubbing.current = false;
          pointerY.set(Number.POSITIVE_INFINITY);
        }}
      >
        {STEPS.map((_, i) => (
          <Tick
            key={i}
            index={i}
            answered={!!answers[i]}
            active={i === active}
            pointerY={pointerY}
            reduce={reduce}
            onJump={() => onJump(i)}
            setRef={(el) => {
              ticks.current[i] = el;
            }}
          />
        ))}
      </nav>
      <span className={s.rulerCount} aria-live="polite">
        {answered}/{STEPS.length}
      </span>
    </div>
  );
}

/* ---------- Result ---------- */

function CountUp({ to }: { to: number }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) {
      setN(to);
      return;
    }
    const c = animate(0, to, { duration: 0.9, ease: OUT_EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [to, reduce]);
  return <>{n}</>;
}

export function PathCheckMain() {
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<(Answer | undefined)[]>(() => STEPS.map(() => undefined));
  // Mirrors state so two quick taps both build on the latest answers, not a stale render.
  const answersRef = useRef(answers);
  const [active, setActive] = useState(0);
  const [saving, setSaving] = useState(false);
  const questionEls = useRef<(HTMLDivElement | null)[]>([]);
  const resultEl = useRef<HTMLElement | null>(null);

  const answered = answers.filter(Boolean).length;
  const done = answered === STEPS.length;
  const score = answers.filter((a) => a === "yes").length;
  const fixes = STEPS.filter((_, i) => answers[i] && answers[i] !== "yes");
  const working = STEPS.filter((_, i) => answers[i] === "yes");
  const v = verdict(score);
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  // The question crossing the middle of the screen is the active one on the ruler.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = questionEls.current.indexOf(e.target as HTMLDivElement);
          if (i !== -1) setActive(i);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    questionEls.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const jump = (i: number) => questionEls.current[i]?.scrollIntoView({ behavior, block: "center" });

  const answer = (i: number, a: Answer) => {
    const next = answersRef.current.map((x, k) => (k === i ? a : x));
    answersRef.current = next;
    setAnswers(next);
    const nextOpen = next.findIndex((x, k) => k > i && !x);
    const target = nextOpen === -1 ? (next.every(Boolean) ? resultEl.current : null) : questionEls.current[nextOpen];
    if (target) {
      // A short beat so the pressed state and the feedback line register before the page moves.
      setTimeout(() => target.scrollIntoView({ behavior, block: nextOpen === -1 ? "start" : "center" }), 320);
    }
  };

  const restart = () => {
    const empty = STEPS.map(() => undefined);
    answersRef.current = empty;
    setAnswers(empty);
    jump(0);
  };

  const save = async () => {
    setSaving(true);
    try {
      await downloadPlan({ score, total: STEPS.length, verdict: v, fixes, working });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <PageHero
        lines={[{ text: "Bio link" }, { text: "audit.", pink: true }]}
        lede="For coaches, creators and consultants who sell from their bio link. Eight yes-or-no questions follow a buyer from your post to your checkout. One minute, a fix plan you can download, no email."
      >
        <motion.a className={s.cta} href="#q1" {...fade(0.45)}>
          <Roll>Start the audit</Roll>
          <span className={`${s.ctaIcon} ${s.ctaIconDown}`}>
            <Arrow />
          </span>
        </motion.a>
      </PageHero>

      <section className={s.check} aria-label="Bio link audit questions">
        <div className={s.checkList}>
          {STEPS.map((_, i) => (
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
        <Ruler answers={answers} active={active} onJump={jump} />
      </section>

      <section ref={resultEl} id="result" className={`${s.list} ${s.result}`} aria-labelledby="result-title">
        <h2 id="result-title" className={s.listTitle}>
          Your result
        </h2>

        {done ? (
          <>
            <motion.div
              className={s.resultHead}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: OUT_EASE }}
            >
              <p className={s.resultScore} aria-label={`${score} out of ${STEPS.length}`}>
                <CountUp to={score} />
                <span className={s.resultOf}>/{STEPS.length}</span>
              </p>
              <div>
                <p className={s.resultVerdict} role="status">
                  {v.title}
                </p>
                <p className={s.resultSub}>{v.sub}</p>
              </div>
            </motion.div>

            <div className={s.resultActions}>
              <a className={s.cta} href={CAL_URL} target="_blank" rel="noopener noreferrer">
                <Roll>{fixes.length ? "Get these fixed" : "Book a call"}</Roll>
                <span className={s.ctaIcon}>
                  <Arrow />
                </span>
              </a>
              <button type="button" className={s.ghostBtn} onClick={save} disabled={saving}>
                {saving ? "Preparing PDF…" : "Download your plan (PDF)"}
              </button>
            </div>

            {fixes.length > 0 && (
              <div className={s.fixes}>
                <h3 className={s.fixesTitle}>
                  Your {fixes.length === 1 ? "fix" : `${fixes.length} fixes`}, in order
                </h3>
                {fixes.map((f, i) => (
                  <motion.article
                    key={f.tag}
                    className={s.fix}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: OUT_EASE }}
                  >
                    <span className={s.fixNum}>Fix {pad(i + 1)}</span>
                    <h4 className={s.fixTitle}>{f.fix}</h4>
                    <div className={s.fixCols}>
                      <div>
                        <p className={s.fixLabel}>What’s happening</p>
                        <p className={s.fixText}>{f.problem}</p>
                      </div>
                      <div>
                        <p className={s.fixLabel}>Why it costs you</p>
                        <p className={s.fixText}>{f.cost}</p>
                      </div>
                      <div>
                        <p className={s.fixLabel}>How to fix it</p>
                        <ol className={s.fixSteps}>
                          {f.steps.map((st) => (
                            <li key={st}>{st}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {working.length > 0 && (
              <div className={s.working}>
                <p className={s.fixLabel}>Already working</p>
                <p className={s.workingList}>{working.map((w) => w.tag).join(" · ")}</p>
              </div>
            )}

            <div className={s.resultActions}>
              <button type="button" className={s.textBtn} onClick={restart}>
                Start over
              </button>
            </div>
          </>
        ) : (
          <p className={s.resultPending}>
            Answer all {STEPS.length} to see your score and your plan. {STEPS.length - answered} to go.
          </p>
        )}
      </section>
    </main>
  );
}
