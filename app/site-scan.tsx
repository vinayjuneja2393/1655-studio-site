"use client";

import { useRef, useState, type FormEvent } from "react";
import type { PhoneReport } from "./scan/phone";
import type { Check, Report, ScanError, ScanKind, State } from "./scan/types";
import s from "./site.module.css";
import k from "./tools.module.css";
import { BookCta } from "./ui";

const ERRORS: Record<ScanError, string> = {
  bad_link: "That doesn’t look like a website link. Try something like yoursite.com.",
  not_found: "I couldn’t find that page. Check the spelling and try again.",
  too_slow: "That site took more than 12 seconds to answer, so I stopped waiting. That’s worth fixing on its own. Try again in a minute.",
  blocked: "That site turned my checker away. Some hosts block tools like this one, so it doesn’t mean something’s wrong.",
  not_a_page: "That link opens a file, not a web page. Paste the address of a page.",
  broken: "That page answered with an error. Open it in your browser to see if it’s down.",
  too_big: "That page’s code is more than 6 MB, which is too big for me to read. It’s also too big for a phone.",
  unsafe: "I can only check public websites. Use the site’s normal address.",
  too_many: "That’s a lot of checks in a row. Give it ten minutes, then try again.",
  failed: "Something broke on my side. Try again in a minute.",
};

const LABEL: Record<State, string> = { fix: "Fix this", look: "Look at", pass: "Good", info: "Note" };
const ORDER: Record<State, number> = { fix: 0, look: 1, pass: 2, info: 3 };

function StateIcon({ state }: { state: State }) {
  return (
    <svg className={k.stateIcon} viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {state === "pass" && <path d="M3.5 9.5l3.6 3.6 7.4-8" />}
      {state === "fix" && <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" />}
      {state === "look" && <path d="M9 3.5v6.8M9 14.3v.2" />}
      {state === "info" && <path d="M4 9h10" />}
    </svg>
  );
}

function verdict(fixes: number, looks: number) {
  if (fixes === 0 && looks === 0) return "Nothing to fix here.";
  if (fixes === 0) return `No big problems. ${looks} ${looks === 1 ? "thing is" : "things are"} worth a look.`;
  return `${fixes} ${fixes === 1 ? "thing" : "things"} to fix${looks ? `, and ${looks} worth a look` : ""}.`;
}

/** The results as plain text, to send to whoever looks after the site. */
function asText(name: string, report: Report, todo: Check[]) {
  return [
    `${name}: ${report.url}`,
    "",
    ...todo.flatMap((c, i) => [`${i + 1}. ${c.title}`, `   ${c.found}`, ...(c.fix ? [`   Fix: ${c.fix}`] : []), ""]),
    "Checked with the free tools at https://www.1655.studio/tools",
  ].join("\n");
}

type Phone = { state: "running" } | { state: "failed" } | { state: "done"; report: PhoneReport };

function CheckList({ checks }: { checks: Check[] }) {
  return (
    <ul className={k.checks}>
      {[...checks]
        .sort((a, b) => ORDER[a.state] - ORDER[b.state])
        .map((c) => (
          <li key={c.title} className={k.item}>
            <p className={k.state} data-state={c.state}>
              <StateIcon state={c.state} />
              {LABEL[c.state]}
            </p>
            <h4 className={k.itemTitle}>{c.title}</h4>
            <div className={k.itemBody}>
              <p>{c.found}</p>
              {c.fix && (
                <p>
                  <strong>How to fix it:</strong> {c.fix}
                </p>
              )}
            </div>
          </li>
        ))}
    </ul>
  );
}

type Props = {
  kind: ScanKind;
  name: string;
  button: string;
  limits: string;
  /** Also ask Google to test the page on a phone. Takes up to a minute, so it fills in after the rest. */
  phoneTest?: boolean;
};

/** The link box and the results, shared by the website analyzer and the SEO checker. */
export function SiteScan({ kind, name, button, limits, phoneTest = false }: Props) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [copied, setCopied] = useState(false);
  const [phone, setPhone] = useState<Phone | null>(null);
  const phoneCall = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLElement>(null);

  const testPhone = async (page: string) => {
    const call = new AbortController();
    phoneCall.current = call;
    setPhone({ state: "running" });
    try {
      const res = await fetch("/api/speed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: page }),
        signal: call.signal,
      });
      if (!res.ok) throw new Error("failed");
      const found: PhoneReport = await res.json();
      if (call.signal.aborted) return;
      setPhone({ state: "done", report: found });
      setCopied(false);
    } catch {
      // Checking another page cancels this one. Only a real failure is worth showing.
      if (!call.signal.aborted) setPhone({ state: "failed" });
    }
  };

  const run = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!url.trim()) {
      setError("Paste your website link first.");
      input.current?.focus();
      return;
    }
    phoneCall.current?.abort();
    setPhone(null);
    setBusy(true);
    setError(null);
    setCopied(false);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, kind }),
      });
      const data: Report | { error: ScanError } | null = await res.json().catch(() => null);
      if (!data || "error" in data) {
        setReport(null);
        setError((data && ERRORS[data.error]) ?? ERRORS.failed);
        return;
      }
      setReport(data);
      if (phoneTest) void testPhone(data.url);
      const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      requestAnimationFrame(() => {
        result.current?.focus({ preventScroll: true });
        result.current?.scrollIntoView({ behavior, block: "start" });
      });
    } catch {
      setReport(null);
      setError("I couldn’t reach the checker. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  // Google's test has its own score, so it never changes the first one after someone has read it.
  const all = report?.groups.flatMap((g) => g.checks) ?? [];
  const scored = all.filter((c) => c.state !== "info");
  const passed = scored.filter((c) => c.state === "pass").length;
  const needsWork = (checks: Check[]) =>
    checks.filter((c) => c.state === "fix" || c.state === "look").sort((a, b) => ORDER[a.state] - ORDER[b.state]);
  const found = needsWork(all);
  const fixes = found.filter((c) => c.state === "fix").length;
  const todo = phone?.state === "done" ? needsWork([...all, ...phone.report.checks]) : found;

  const copy = async () => {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(asText(name, report, todo));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <form className={k.scanForm} onSubmit={run} noValidate data-clarity-mask="true">
        <label className={k.scanLabel} htmlFor="scan-url">
          Your website link
        </label>
        <div className={k.scanRow}>
          <input
            ref={input}
            id="scan-url"
            name="url"
            className={k.scanInput}
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            placeholder="yoursite.com"
            maxLength={2000}
            value={url}
            aria-invalid={error ? true : undefined}
            aria-describedby="scan-msg"
            onChange={(e) => {
              setUrl(e.target.value);
              setError(null);
            }}
          />
          <button type="submit" className={k.scanBtn} disabled={busy}>
            {busy ? "Checking…" : button}
          </button>
        </div>
        <p id="scan-msg" className={k.scanMsg} data-bad={Boolean(error)} role="status">
          {error ?? (busy ? "Opening your page and reading it." : "It checks one page at a time. I don’t save the link or the results.")}
        </p>
      </form>

      {report && (
        <section ref={result} tabIndex={-1} className={k.report} aria-labelledby="report-title" data-clarity-mask="true">
          <h2 id="report-title" className={s.listTitle}>
            Your results
          </h2>
          <div className={s.resultHead}>
            <p className={k.score} aria-label={`${passed} of ${scored.length} checks passed`}>
              {passed}
              <span className={s.resultOf}>/{scored.length}</span>
            </p>
            <div>
              <p className={s.resultVerdict}>{verdict(fixes, found.length - fixes)}</p>
              <p className={k.checked}>{report.url}</p>
              {phone && (
                <p className={k.checked}>
                  {phone.state === "running" && "Phone speed: Google is testing it now. This can take a minute."}
                  {phone.state === "failed" && "Phone speed: Google couldn’t test this page."}
                  {phone.state === "done" && (
                    <>
                      Phone speed: <a href="#phone">{phone.report.score} out of 100</a>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>

          <div className={s.resultActions}>
            <BookCta label={todo.length ? "Get these fixed" : "Book a call"} />
            {todo.length > 0 && (
              <button type="button" className={s.ghostBtn} onClick={copy}>
                {copied ? "Copied" : "Copy the fixes"}
              </button>
            )}
          </div>

          {report.groups.map((g) => (
            <div key={g.title} className={k.group}>
              <h3 className={k.groupTitle}>{g.title}</h3>
              <CheckList checks={g.checks} />
            </div>
          ))}

          {phone && (
            <div id="phone" className={k.group} aria-busy={phone.state === "running"}>
              <h3 className={k.groupTitle}>How does it do on a phone?</h3>
              {phone.state === "done" ? (
                <CheckList checks={phone.report.checks} />
              ) : (
                <p className={k.waiting} data-running={phone.state === "running"}>
                  {phone.state === "running"
                    ? "Google is opening your page on a simulated phone. It can take a minute, and the results will show up here."
                    : "Google couldn’t finish the test. Try again in a few minutes, or use the link below to run it on Google’s own page."}
                </p>
              )}
            </div>
          )}

          <p className={k.limits}>
            {limits}{" "}
            {kind === "site" && (
              <a href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(report.url)}`} target="_blank" rel="noopener noreferrer">
                {phoneTest ? "See Google’s full report" : "Test this page on Google PageSpeed"}
              </a>
            )}
          </p>
        </section>
      )}
    </>
  );
}
