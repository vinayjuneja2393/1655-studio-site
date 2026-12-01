"use client";

import { useChat } from "@ai-sdk/react";
import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { CHAT_LIMITS } from "./chat-limits";
import { CAL_URL, EMAIL } from "./links";
import c from "./chat.module.css";

const OPEN_EVENT = "1655:open-chat";
const STORE_KEY = "1655-ai-chat";

/** Opens the 1655 chat from anywhere on the page. */
export function openChat() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const STARTERS = [
  "What exactly do you build?",
  "How does a project run, week by week?",
  "What does it cost?",
  "Is this right for a fitness coach?",
];

/** Turns URLs and bare cal.com / 1655.studio links in a reply into real links. */
function linkify(text: string): ReactNode[] {
  const pattern = /(https?:\/\/[^\s)]+|(?:www\.)?(?:cal\.com|1655\.studio)\/?[^\s)]*)/g;
  return text.split(pattern).map((chunk, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{chunk}</Fragment>;
    const trimmed = chunk.replace(/[.,!?]+$/, "");
    const tail = chunk.slice(trimmed.length);
    const href = trimmed.startsWith("http") ? trimmed : `https://${trimmed.replace(/^www\./, "")}`;
    return (
      <Fragment key={i}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {trimmed}
        </a>
        {tail}
      </Fragment>
    );
  });
}

function Avatar({ size }: { size: number }) {
  return <Image src="/vinay-avatar.png" alt="" width={size} height={size} className={c.avatar} />;
}

export function Chat() {
  const [open, setOpen] = useState(false);
  // "ai" once a free Gemini key is set on the server, "faq" until then. Decides what the window calls itself.
  const [mode, setMode] = useState<"ai" | "faq">("faq");
  const [input, setInput] = useState("");
  const { messages, sendMessage, setMessages, status, error, regenerate, stop } = useChat();
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const restored = useRef(false);

  const busy = status === "submitted" || status === "streaming";
  const full = messages.length >= CHAT_LIMITS.messages;

  // Keep the conversation for this visit, so it survives moving between pages.
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    try {
      const saved = sessionStorage.getItem(STORE_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch {
      // Storage blocked or bad data: start fresh.
    }
  }, [setMessages]);

  useEffect(() => {
    if (status !== "ready" || !restored.current) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages));
    } catch {
      // Private mode: the chat still works, it just won't carry across pages.
    }
  }, [messages, status]);

  // The launcher waits until the visitor scrolls, so it never sits on top of the hero buttons.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    fetch("/api/chat")
      .then((r) => r.json())
      .then((d: { mode?: string }) => setMode(d.mode === "ai" ? "ai" : "faq"))
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    if (!open) return;
    field.current?.focus({ preventScroll: true });
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, status, open]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  };

  const send = (text: string) => {
    const clean = text.trim().slice(0, CHAT_LIMITS.chars);
    if (!clean || busy || full) return;
    sendMessage({ text: clean });
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={c.launcher}
        data-hidden={open || !scrolled}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="ai-chat"
        aria-hidden={open || !scrolled || undefined}
        tabIndex={open || !scrolled ? -1 : 0}
      >
        <span className={c.launcherFace}>
          <Avatar size={40} />
          <span className={c.live} aria-hidden="true" />
        </span>
        <span className={c.launcherText}>
          Ask 1655
          <small>Answers in seconds</small>
        </span>
      </button>

      <div id="ai-chat" className={c.panel} data-open={open} role="dialog" aria-label="Chat with 1655" inert={!open}>
        <header className={c.head}>
          <Avatar size={44} />
          <div className={c.headText}>
            <p className={c.name}>{mode === "ai" ? "1655 AI" : "1655 Assistant"}</p>
            <p className={c.note}>
              {mode === "ai"
                ? "An AI trained on how Vinay works. It can get things wrong."
                : "Instant answers from how Vinay works. For anything else, book a call."}
            </p>
          </div>
          <button type="button" className={c.close} onClick={close} aria-label="Close chat">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div ref={log} className={c.log} aria-live="polite">
          <div className={c.row}>
            <Avatar size={28} />
            <p className={c.bot}>
              Hi! Ask me anything about how Vinay builds pages, emails and checkouts for creators, coaches and consultants.
            </p>
          </div>

          {messages.length === 0 && (
            <div className={c.starters}>
              <p className={c.startersLabel}>Try one</p>
              {STARTERS.map((q) => (
                <button key={q} type="button" className={c.starter} onClick={() => send(q)}>
                  {q}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => {
            const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
            if (!text) return null;
            return m.role === "user" ? (
              <p key={m.id} className={c.user}>
                {text}
              </p>
            ) : (
              <div key={m.id} className={c.row}>
                <Avatar size={28} />
                <p className={c.bot}>{linkify(text)}</p>
              </div>
            );
          })}

          {status === "submitted" && (
            <div className={c.row}>
              <Avatar size={28} />
              <p className={`${c.bot} ${c.typing}`} aria-label="Typing">
                <span />
                <span />
                <span />
              </p>
            </div>
          )}

          {error && (
            <div className={c.error} role="alert">
              <p>
                {/* The route's own limits send a readable sentence; anything else (the AI service is down,
                    out of credit) gets a fallback that still leads somewhere useful. */}
                {error.message.length < 160 && error.message !== "An error occurred." ? (
                  error.message
                ) : (
                  <>
                    I can’t answer right now. Vinay can:{" "}
                    <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                      book a call
                    </a>{" "}
                    or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </>
                )}
              </p>
              <button type="button" onClick={() => regenerate()}>
                Try again
              </button>
            </div>
          )}

          {full && (
            <p className={c.full}>
              That’s a long chat. A call will be faster:{" "}
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                book one here
              </a>
              .
            </p>
          )}
        </div>

        <form className={c.form} onSubmit={onSubmit}>
          <label htmlFor="ai-chat-input" className={c.srOnly}>
            Ask 1655 a question
          </label>
          <textarea
            ref={field}
            id="ai-chat-input"
            className={c.input}
            rows={1}
            value={input}
            maxLength={CHAT_LIMITS.chars}
            placeholder={full ? "Book a call to keep going" : "Ask about pages, emails, pricing…"}
            disabled={full}
            enterKeyHint="send"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
          />
          {busy ? (
            <button type="button" className={c.send} onClick={() => stop()} aria-label="Stop the reply">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            </button>
          ) : (
            <button type="submit" className={c.send} disabled={!input.trim() || full} aria-label="Send">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </form>
        <p className={c.foot}>
          Rather talk to Vinay?{" "}
          <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
        </p>
      </div>
    </>
  );
}
