"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { COACH_PAGE } from "./coach-page-data";
import { SERVICES, serviceHref } from "./services-data";
import t from "./studio.module.css";
import { TOOLS_PAGE } from "./tools-data";
import { ArrowRight } from "./ui";

/* ---------- Header nav: Services opens a menu of the four services; hover on a mouse, tap or Enter anywhere.
   The menu stays in the HTML while closed (hidden and inert), so crawlers and screen readers see real links. ---------- */

export function HeaderNav() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const hovering = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const enter = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = true;
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = false;
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <nav className={t.nav} aria-label="Main">
      <div
        ref={wrap}
        className={t.navItem}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onBlur={(e) => {
          if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
        }}
      >
        <button
          ref={button}
          type="button"
          className={t.navLink}
          aria-expanded={open}
          aria-controls="services-menu"
          // A mouse has already opened it on hover, so a click there keeps it open instead of toggling it shut.
          // Keyboard (detail 0) and touch still toggle.
          onClick={(e) => setOpen((o) => (e.detail > 0 && hovering.current ? true : !o))}
        >
          Services
          <svg className={t.chev} viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <div id="services-menu" className={t.dropdown} data-open={open} inert={!open}>
          {SERVICES.map((sv) => (
            <a key={sv.slug} className={t.dropItem} href={serviceHref(sv.slug)}>
              <span>
                <span className={t.dropName}>{sv.name}</span>
                <span className={t.dropShort}>{sv.short}</span>
              </span>
            </a>
          ))}
          <a className={t.dropItem} href={COACH_PAGE.path}>
            <span>
              <span className={t.dropName}>{COACH_PAGE.topic}</span>
              <span className={t.dropShort}>The whole site: up to 5 pages, written and built.</span>
            </span>
          </a>
          <a className={t.dropAll} href="/services">
            All services
            <ArrowRight />
          </a>
        </div>
      </div>
      <a className={t.navLink} href="/#work">
        Work
      </a>
      <a className={t.navLink} href="/#pricing">
        Pricing
      </a>
      <a className={t.navLink} href="/#how-it-works">
        Process
      </a>
      <a className={t.navLink} href="/blog">
        Blog
      </a>
      <a className={t.navLink} href="/labs">
        AI Labs
      </a>
      <a className={t.navLink} href={TOOLS_PAGE.path}>
        Free tools
      </a>
    </nav>
  );
}
