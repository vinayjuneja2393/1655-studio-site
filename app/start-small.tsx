"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { SMALL_OFFERS, money } from "./home-data";
import { EMAIL, LOOPS_FORM_URL } from "./links";
import t from "./studio.module.css";
import { ArrowRight, Roll } from "./ui";

const FIELDS = ["name", "email", "site", "sells", "issue"] as const;
type Field = (typeof FIELDS)[number];
type Values = Record<Field, string>;

const EMPTY: Values = { name: "", email: "", site: "", sells: "", issue: "" };

function check(field: Field, value: string) {
  const v = value.trim();
  switch (field) {
    case "name":
      return v ? "" : "Add your name.";
    case "email":
      if (!v) return "Add your email, so I can reply.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "That email looks off. Check for a typo.";
    case "site":
      return v ? "" : "Add your website or the link in your bio.";
    case "sells":
      return v ? "" : "Tell me what you sell.";
    case "issue":
      return v ? "" : "Tell me what isn’t working, even in a few words.";
  }
}

/** Website, offer and problem in one block: it lands in the contact's Notes in Loops, or in the email body. */
const summary = (v: Values) => `Website: ${v.site.trim()}\nSells: ${v.sells.trim()}\nNot working: ${v.issue.trim()}`;

type Status = "idle" | "sending" | "sent" | "mailed" | "error";

/** The smaller ways in, under the plans. The button opens a short form; answers go to Loops as a new contact. */
export function StartSmall() {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const downOnBackdrop = useRef(false);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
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

  const update = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    // Once a field has shown an error, it clears the moment the answer is fixed.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: check(field, value) }));
  };

  // Empty fields wait for submit; a filled one that's wrong (a broken email) is flagged when you leave it.
  const blur = (field: Field) => {
    if (values[field].trim()) setErrors((e) => ({ ...e, [field]: check(field, values[field]) }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = Object.fromEntries(FIELDS.map((f) => [f, check(f, values[f])])) as Values;
    setErrors(found);
    const firstBad = FIELDS.find((f) => found[f]);
    if (firstBad) {
      form.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    // Bots fill every field, people never see this one.
    if (new FormData(e.currentTarget).get("company")) {
      setStatus("sent");
      return;
    }

    const name = values.name.trim();
    if (!LOOPS_FORM_URL) {
      const subject = `Start smaller: ${name}`;
      const body = `Name: ${name}\nEmail: ${values.email.trim()}\n${summary(values)}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailed");
      return;
    }

    setStatus("sending");
    setFailure("");
    const [firstName, ...rest] = name.split(/\s+/);
    try {
      const res = await fetch(LOOPS_FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          email: values.email.trim(),
          firstName,
          lastName: rest.join(" "),
          userGroup: "Start smaller",
          source: "1655.studio pricing",
          notes: summary(values),
        }),
      });
      if (res.status === 429) throw new Error("Too many tries in a row. Wait a minute, then send again.");
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || "That didn’t send.");
      setStatus("sent");
    } catch (err) {
      setFailure(err instanceof Error ? err.message : "That didn’t send.");
      setStatus("error");
    }
  };

  const field = (
    name: Field,
    label: string,
    input: { type?: string; inputMode?: "email" | "url"; autoComplete?: string; placeholder?: string },
    multiline = false,
  ) => {
    const err = errors[name];
    const props = {
      id: `ss-${name}`,
      name,
      className: t.input,
      value: values[name],
      placeholder: input.placeholder,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `ss-${name}-error` : undefined,
      onBlur: () => blur(name),
    };
    return (
      <div className={t.field}>
        <label className={t.label} htmlFor={props.id}>
          {label}
        </label>
        {multiline ? (
          <textarea
            {...props}
            rows={4}
            onChange={(e) => update(name, e.target.value)}
            onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") form.current?.requestSubmit();
            }}
          />
        ) : (
          <input
            {...props}
            type={input.type ?? "text"}
            inputMode={input.inputMode}
            autoComplete={input.autoComplete}
            autoCapitalize={input.inputMode ? "none" : undefined}
            spellCheck={input.inputMode ? false : undefined}
            onChange={(e) => update(name, e.target.value)}
          />
        )}
        {err && (
          <p id={`ss-${name}-error`} className={t.fieldError}>
            {err}
          </p>
        )}
      </div>
    );
  };

  const first = values.name.trim().split(/\s+/)[0];
  const done = status === "sent" || status === "mailed";

  return (
    <>
      <div id="start-smaller" className={t.small}>
        <div>
          <h3 className={t.smallTitle}>Want to start smaller?</h3>
          <p className={t.smallLine}>Tell me what you sell and what isn’t working. I’ll reply with the right first step.</p>
        </div>
        <div className={t.smallOffers}>
          <div>
            <p className={t.smallPrice}>{money(SMALL_OFFERS.teardown)}</p>
            <p className={t.smallWhat}>A teardown of your page</p>
          </div>
          <div>
            <p className={t.smallPrice}>{money(SMALL_OFFERS.sprint)}</p>
            <p className={t.smallWhat}>One page, live in 7 days</p>
          </div>
        </div>
        <div>
          <button type="button" className={t.smallBtn} onClick={open} aria-haspopup="dialog">
            <Roll>Tell me about your page</Roll>
            <ArrowRight />
          </button>
        </div>
      </div>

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
                  ? `I’ll read it myself and reply to ${values.email.trim()} with the right first step.`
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
                Five quick answers. I’ll suggest the {money(SMALL_OFFERS.teardown)} teardown, the{" "}
                {money(SMALL_OFFERS.sprint)} one-page sprint, or neither.
              </p>
              <form ref={form} className={t.form} noValidate onSubmit={submit}>
                {field("name", "Your name", { autoComplete: "name" })}
                {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email" })}
                {field("site", "Your website or bio link", {
                  inputMode: "url",
                  autoComplete: "url",
                  placeholder: "yoursite.com or instagram.com/you",
                })}
                {field("sells", "What do you sell?", { placeholder: "A 12-week coaching program, $1,500" })}
                {field(
                  "issue",
                  "What isn’t working?",
                  { placeholder: "People ask for the price in my DMs, then go quiet." },
                  true,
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
