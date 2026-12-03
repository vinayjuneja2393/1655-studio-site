"use client";

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import t from "./studio.module.css";

/** A label that explains itself: tap or click toggles a short note under it, a mouse can just hover. */
export function InfoTip({ label, children }: { label: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const hover = (e: ReactPointerEvent, next: boolean) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (next) setOpen(true);
    else closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  return (
    <span ref={wrap} className={t.tip} onPointerEnter={(e) => hover(e, true)} onPointerLeave={(e) => hover(e, false)}>
      <button
        type="button"
        className={t.tipBtn}
        aria-expanded={open}
        aria-controls={id}
        // A mouse already opened it on hover, so its click shouldn't close it again.
        onClick={(e) => setOpen((o) => (e.detail > 0 && matchMedia("(hover: hover)").matches ? true : !o))}
      >
        {label}
        <svg className={t.tipIcon} viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 9v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="6.2" r="1.1" fill="currentColor" />
        </svg>
      </button>
      <span id={id} role="note" className={t.tipBubble} data-open={open} inert={!open}>
        {children}
      </span>
    </span>
  );
}
