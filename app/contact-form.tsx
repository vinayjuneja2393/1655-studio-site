"use client";

import { useState, type FormEvent, type HTMLInputTypeAttribute } from "react";
import css from "./home.module.css";
import { EMAIL } from "./links";
import { ArrowRight } from "./ui";

type Field = "name" | "email" | "site" | "note";
type Values = Record<Field, string>;
type Status = "idle" | "sending" | "sent" | "mailed" | "error";

const EMPTY: Values = { name: "", email: "", site: "", note: "" };

const check = (f: Field, v: Values) => {
  const x = v[f].trim();
  if (f === "name" && !x) return "What should I call you?";
  if (f === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)) return x ? "That email looks incomplete, like name@site.com." : "I need an email to reply to.";
  if (f === "note" && !x) return "One line about what you sell is enough.";
  return undefined;
};

/** The form at the bottom of the home page. /api/contact emails it to Vinay; with no mail key it opens their email app instead. */
export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");

  const update = (f: Field, value: string) => {
    const next = { ...values, [f]: value };
    setValues(next);
    if (errors[f]) setErrors((e) => ({ ...e, [f]: check(f, next) }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = Object.fromEntries((["name", "email", "note"] as const).map((f) => [f, check(f, values)])) as Partial<Values>;
    setErrors(found);
    const bad = (["name", "email", "note"] as const).find((f) => found[f]);
    if (bad) return document.getElementById(`c-${bad}`)?.focus();

    const company = new FormData(e.currentTarget).get("company");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });
      if (res.status === 503) {
        const body = `${values.note}\n\nWebsite: ${values.site || "none yet"}\n${values.name}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${values.name}`)}&body=${encodeURIComponent(body)}`;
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

  if (status === "sent" || status === "mailed")
    return (
      <div className={css.form} role="status">
        <p className={css.formDone}>{status === "sent" ? `Got it, ${values.name.trim().split(/\s+/)[0]}.` : "Almost there."}</p>
        <p>
          {status === "sent"
            ? "I read every one of these myself. I’ll write back to your email."
            : "Your email app should be open with everything filled in. Press send there and it’s with me."}
        </p>
      </div>
    );

  const field = (f: Field, label: string, o: { hint?: string; placeholder?: string; type?: HTMLInputTypeAttribute; auto?: string; max: number; area?: boolean }) => {
    const props = {
      id: `c-${f}`,
      name: f,
      value: values[f],
      placeholder: o.placeholder,
      maxLength: o.max,
      "aria-invalid": errors[f] ? true : undefined,
      "aria-describedby": errors[f] ? `c-${f}-error` : undefined,
    };
    return (
      <div className={css.field}>
        <label htmlFor={`c-${f}`}>
          {label} {o.hint && <span>{o.hint}</span>}
        </label>
        {o.area ? (
          <textarea {...props} rows={4} onChange={(e) => update(f, e.target.value)} />
        ) : (
          <input {...props} type={o.type ?? "text"} autoComplete={o.auto} onChange={(e) => update(f, e.target.value)} />
        )}
        {errors[f] && (
          <p id={`c-${f}-error`} className={css.fieldError}>
            {errors[f]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className={css.form} noValidate onSubmit={submit} data-clarity-mask="true">
      {field("name", "Your name", { auto: "name", max: 120 })}
      {field("email", "Email", { type: "email", auto: "email", max: 200, placeholder: "you@yoursite.com" })}
      {field("site", "Website or bio link", { hint: "if you have one", auto: "url", max: 300, placeholder: "yoursite.com" })}
      {field("note", "What do you sell, and what’s in the way?", { area: true, max: 3000 })}
      <div className={css.honey} aria-hidden="true">
        <label htmlFor="c-company">Company</label>
        <input id="c-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className={css.formSend} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send it to Vinay"}
        <ArrowRight />
      </button>
      <p className={css.formSmall}>
        I only use this to reply to you. <a href="/privacy">Privacy policy</a>
      </p>
      {status === "error" && (
        <p className={css.fieldError} role="alert">
          {failure} Try again, or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      )}
    </form>
  );
}
