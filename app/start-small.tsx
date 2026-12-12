"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { DRAFT, CREDIT, money } from "./home-data";
import { EMAIL } from "./links";
import { ISSUES, OTHER, SELLS, describe } from "./start-small-options";
import t from "./studio.module.css";
import s from "./site.module.css";
import { Mark } from "./mark";
import { ArrowRight, Roll } from "./ui";

type Answers = {
  name: string;
  email: string;
  site: string;
  sells: string[];
  sellsOther: string;
  issue: string[];
  issueOther: string;
  note: string;
};
type Field = keyof Answers;
type Group = "sells" | "issue";
type TextField = Exclude<Field, Group>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Answers = { name: "", email: "", site: "", sells: [], sellsOther: "", issue: [], issueOther: "", note: "" };

const OPTIONS = { sells: SELLS, issue: ISSUES };
const OTHER_OF = { sells: "sellsOther", issue: "issueOther" } as const;

/** Checked in page order, so a failed send lands on the first answer that needs fixing. The note is optional. */
const REQUIRED: Field[] = ["name", "email", "site", "sells", "sellsOther", "issue", "issueOther"];

function check(field: Field, a: Answers) {
  switch (field) {
    case "name":
      return a.name.trim() ? "" : "Add your name.";
    case "email": {
      const v = a.email.trim();
      if (!v) return "Add your email, so I can reply.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "That email looks off. Check for a typo.";
    }
    case "site":
      return a.site.trim() ? "" : "Add your website or the link in your bio.";
    case "sells":
      return a.sells.length ? "" : "Pick at least one.";
    case "sellsOther":
      return !a.sells.includes(OTHER) || a.sellsOther.trim() ? "" : "Tell me what else you sell.";
    case "issue":
      return a.issue.length ? "" : "Pick at least one.";
    case "issueOther":
      return !a.issue.includes(OTHER) || a.issueOther.trim() ? "" : "Tell me what else isn’t working, even in a few words.";
    default:
      return "";
  }
}

/** The answers as they're sent: trimmed, and a "Something else" box only counts while it's ticked. */
const clean = (a: Answers) => ({
  name: a.name.trim(),
  email: a.email.trim(),
  site: a.site.trim(),
  sells: a.sells,
  sellsOther: a.sells.includes(OTHER) ? a.sellsOther.trim() : "",
  issue: a.issue,
  issueOther: a.issue.includes(OTHER) ? a.issueOther.trim() : "",
  note: a.note.trim(),
});

/** Every answer in one block, for the prefilled email used if Resend is ever switched off. */
const summary = (a: ReturnType<typeof clean>) =>
  [
    `Name: ${a.name}`,
    `Email: ${a.email}`,
    `Website: ${a.site}`,
    `Sells: ${describe(a.sells, a.sellsOther).join(", ")}`,
    `Not working: ${describe(a.issue, a.issueOther).join("; ")}`,
    ...(a.note ? [`Notes: ${a.note}`] : []),
  ].join("\n");

type Status = "idle" | "sending" | "sent" | "mailed" | "error";

type InputOptions = {
  type?: string;
  inputMode?: "email" | "url";
  autoComplete?: string;
  placeholder?: string;
  maxLength: number;
  ariaLabel?: string;
  multiline?: boolean;
  autoFocus?: boolean;
};

const examples = [
  {
    role: "Coach",
    before: "Unlock your full potential.",
    headline: "Get stronger in three lunch breaks a week.",
    detail: "12 weeks of coaching for busy parents. Three 30-minute workouts a week, with a form check every Friday.",
    price: "$1,200",
    action: "Apply for coaching",
  },
  {
    role: "Creator",
    before: "Level up your content.",
    headline: "Publish your first four podcast episodes.",
    detail: "A four-week live course for first-time hosts. Bring your idea. We’ll script, record and edit one episode each week.",
    price: "$1,000",
    action: "Join the course",
  },
  {
    role: "Consultant",
    before: "Scale your agency with confidence.",
    headline: "Hand off new clients without a kickoff scramble.",
    detail: "In two weeks, I’ll turn your agency’s onboarding calls and scattered notes into one checklist your team can run.",
    price: "$3,000",
    action: "Book a fit call",
  },
];

export function StartSmall() {
  const [example, setExample] = useState(examples[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const downOnBackdrop = useRef(false);
  const [values, setValues] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");

  const open = () => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    // The close button comes first, so a phone opens without its keyboard. A mouse user starts typing at once.
    if (matchMedia("(pointer: fine)").matches) form.current?.querySelector<HTMLInputElement>("input")?.focus();
  };

  const close = () => dialog.current?.close();

  // Typed answers survive a close, old errors don't. After a send, the form starts fresh.
  const onClosed = () => {
    setErrors({});
    if (status === "sent" || status === "mailed") setValues(EMPTY);
    if (status !== "sending") setStatus("idle");
  };

  const update = (field: TextField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once a field has shown an error, it clears the moment the answer is fixed.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: check(field, next) }));
  };

  // Empty fields wait for submit; a filled one that's wrong (a broken email) is flagged when you leave it.
  const blur = (field: TextField) => {
    if (values[field].trim()) setErrors((e) => ({ ...e, [field]: check(field, values) }));
  };

  const toggle = (group: Group, option: string) => {
    const on = !values[group].includes(option);
    // Kept in list order, so the email reads the same way the options do.
    const picked = OPTIONS[group].filter((o) => (o === option ? on : values[group].includes(o)));
    const next = { ...values, [group]: picked };
    setValues(next);
    const other = OTHER_OF[group];
    setErrors((e) => ({
      ...e,
      ...(e[group] ? { [group]: check(group, next) } : {}),
      ...(e[other] ? { [other]: check(other, next) } : {}),
    }));
  };

  const focusField = (f: Field) => {
    const target = document.getElementById(`ss-${f}`);
    if (f === "sells" || f === "issue") {
      target?.querySelector("input")?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest" });
    } else {
      target?.focus();
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = Object.fromEntries(REQUIRED.map((f) => [f, check(f, values)])) as Errors;
    setErrors(found);
    const firstBad = REQUIRED.find((f) => found[f]);
    if (firstBad) {
      focusField(firstBad);
      return;
    }
    // Bots fill every field, people never see this one.
    if (new FormData(e.currentTarget).get("company")) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setFailure("");
    const answers = clean(values);
    try {
      const res = await fetch("/api/start-smaller", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      // The Resend key is missing: hand the answers to their email app instead.
      if (res.status === 503) {
        const subject = `First Draft request: ${answers.name}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(answers))}`;
        setStatus("mailed");
        return;
      }
      if (res.status === 429) throw new Error("Too many tries in a row. Give it a few minutes.");
      if (!res.ok) throw new Error("That didn’t send.");
      setStatus("sent");
    } catch (err) {
      setFailure(err instanceof Error ? err.message : "That didn’t send.");
      setStatus("error");
    }
  };

  const input = (name: TextField, o: InputOptions) => {
    const err = errors[name];
    const props = {
      id: `ss-${name}`,
      name,
      className: t.input,
      value: values[name],
      placeholder: o.placeholder,
      maxLength: o.maxLength,
      autoFocus: o.autoFocus,
      "aria-label": o.ariaLabel,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `ss-${name}-error` : undefined,
      onBlur: () => blur(name),
    };
    return (
      <>
        {o.multiline ? (
          <textarea
            {...props}
            rows={3}
            onChange={(e) => update(name, e.target.value)}
            onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") form.current?.requestSubmit();
            }}
          />
        ) : (
          <input
            {...props}
            type={o.type ?? "text"}
            inputMode={o.inputMode}
            autoComplete={o.autoComplete}
            autoCapitalize={o.inputMode ? "none" : undefined}
            spellCheck={o.inputMode ? false : undefined}
            onChange={(e) => update(name, e.target.value)}
          />
        )}
        {err && (
          <p id={`ss-${name}-error`} className={t.fieldError}>
            {err}
          </p>
        )}
      </>
    );
  };

  const field = (name: TextField, label: ReactNode, o: InputOptions) => (
    <div className={t.field}>
      <label className={t.label} htmlFor={`ss-${name}`}>
        {label}
      </label>
      {input(name, o)}
    </div>
  );

  const choices = (group: Group, label: string, otherLabel: string) => {
    const err = errors[group];
    return (
      <div
        id={`ss-${group}`}
        className={t.field}
        role="group"
        aria-labelledby={`ss-${group}-label`}
        aria-describedby={err ? `ss-${group}-error` : undefined}
      >
        <p id={`ss-${group}-label`} className={t.label}>
          {label} <span className={t.labelHint}>Pick any</span>
        </p>
        <div className={group === "sells" ? t.choicesGrid : t.choices}>
          {OPTIONS[group].map((o) => (
            <label key={o} className={t.choice}>
              <input
                type="checkbox"
                className={t.choiceInput}
                checked={values[group].includes(o)}
                onChange={() => toggle(group, o)}
              />
              <span className={t.choiceBox} aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12">
                  <path
                    d="M2.5 6.2 4.8 8.5 9.5 3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {o}
            </label>
          ))}
        </div>
        {err && (
          <p id={`ss-${group}-error`} className={t.fieldError}>
            {err}
          </p>
        )}
        {/* Ticking "Something else" opens a box for it, with the cursor already there. */}
        {values[group].includes(OTHER) &&
          input(OTHER_OF[group], { placeholder: otherLabel, ariaLabel: otherLabel, maxLength: 200, autoFocus: true })}
      </div>
    );
  };

  const first = values.name.trim().split(/\s+/)[0];
  const done = status === "sent" || status === "mailed";

  return (
    <>
      <section id="start-smaller" className={s.list} data-surface="warm" aria-labelledby="draft-title">
        <p className={s.listTitle}>{DRAFT.name} · {money(DRAFT.price)} USD</p>
        <div className={t.draftLayout}>
          <div className={t.draftPitch}>
            <h2 className={t.bigTitle} id="draft-title">
              Try me on <Mark kind="underline">your offer.</Mark>
            </h2>
            <p className={t.headNote}>
              Send me your link. I’ll rewrite the headline, offer and button your buyers see first.
              You’ll also get a 15–20 minute video walking through five fixes, from your bio to checkout.
            </p>
            <p className={t.headNote}>
              <strong>Use the copy yourself or have me build the page.</strong> {CREDIT}
            </p>
            <button type="button" className={t.smallBtn} onClick={open} aria-haspopup="dialog">
              <Roll>{`Get my ${money(DRAFT.price)} draft`}</Roll>
              <ArrowRight />
            </button>
            <p className={t.draftTime}>Three working days from payment and intake. No call needed.</p>
            <a href="#pricing" className={t.toBuilds}>See full build prices <ArrowRight /></a>
          </div>

          <div className={t.example}>
            <p className={t.exampleLabel}>Sample rewrite</p>
            <div className={t.roles} role="group" aria-label="Choose a sample offer">
              {examples.map(item => (
                <button key={item.role} type="button" aria-pressed={item === example} onClick={() => setExample(item)}>
                  {item.role}
                </button>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className={t.before}><span className={s.visuallyHidden}>Original headline </span><s>{example.before}</s></p>
              <h3 className={t.rewrite}>{example.headline}</h3>
              <p className={t.sampleText}>{example.detail}</p>
              <div className={t.sampleAction}>
                <span>{example.price}</span>
                <span>{example.action} <ArrowRight /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={dialog}
        className={t.dialog}
        aria-labelledby="ss-title"
        onClose={onClosed}
        onPointerDown={(e) => (downOnBackdrop.current = e.target === e.currentTarget)}
        onClick={(e) => {
          // Only a press that starts and ends on the dim backdrop closes it, not a text drag that slips outside.
          if (downOnBackdrop.current && e.target === e.currentTarget) close();
        }}
      >
        <div className={t.dialogInner}>
          <div className={t.dialogHead}>
            <h2 id="ss-title" className={t.dialogTitle}>
              {done ? (status === "sent" ? `Thanks, ${first}.` : "Almost there.") : "Tell me about your page."}
            </h2>
            <button type="button" className={t.dialogClose} onClick={close} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {done ? (
            <>
              <p className={t.dialogNote}>
                {status === "sent"
                  ? `I’ll read it myself and reply to ${values.email.trim()}, with a link to pay if First Draft is a fit.`
                  : "Your email app should open with your answers filled in. Press send there and I’ll reply."}
              </p>
              <div className={t.form}>
                <button type="button" className={t.submit} onClick={close}>
                  Done
                  <ArrowRight />
                </button>
              </div>
            </>
          ) : (
            <>
              <p className={t.dialogNote}>
                I’ll check your link and reply with a payment link if the {money(DRAFT.price)} First Draft is a fit. You won’t be charged here.
              </p>
              <form ref={form} className={t.form} noValidate onSubmit={submit}>
                <div className={t.pair}>
                  {field("name", "Your name", { autoComplete: "name", maxLength: 120 })}
                  {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", maxLength: 200 })}
                </div>
                {field("site", "Your website or bio link", {
                  inputMode: "url",
                  autoComplete: "url",
                  placeholder: "yoursite.com or instagram.com/you",
                  maxLength: 300,
                })}
                {choices("sells", "What do you sell?", "What else do you sell?")}
                {choices("issue", "What isn’t working?", "What else isn’t working?")}
                {field(
                  "note",
                  <>
                    Anything else I should know? <span className={t.labelHint}>Optional</span>
                  </>,
                  { placeholder: "Your price, who it’s for, what you’ve tried.", maxLength: 3000, multiline: true },
                )}
                <div className={t.honey} aria-hidden="true">
                  <label htmlFor="ss-company">Company</label>
                  <input id="ss-company" name="company" tabIndex={-1} autoComplete="off" />
                </div>
                <div className={t.formFoot}>
                  <button type="submit" className={t.submit} disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send it to Vinay"}
                    <ArrowRight />
                  </button>
                  {status === "error" && (
                    <p className={t.formError} role="alert">
                      {failure} Try again, or email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                    </p>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
