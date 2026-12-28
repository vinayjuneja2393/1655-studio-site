"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { COMPANY, INDUSTRIES, RESOURCES, SERVICE_COLUMNS, outside, type NavItem } from "./nav-data";
import css from "./nav.module.css";

/* ---------- The menu. On a wide screen each word opens a full-width panel; on a phone the same groups fold open.
   Everything stays in the HTML while closed (hidden and inert), so crawlers and screen readers see real links. ---------- */

function Item({ item }: { item: NavItem }) {
  const body = (
    <>
      <span className={css.itemName}>
        {item.name}
        {item.href ? item.side && <span>{item.side}</span> : <span>soon</span>}
      </span>
      {item.text && <span className={css.itemNote}>{item.text}</span>}
    </>
  );
  return item.href ? (
    <a className={css.item} href={item.href} {...outside(item.href)}>
      {body}
    </a>
  ) : (
    <span className={css.item} data-soon="">
      {body}
    </span>
  );
}

const list = (items: NavItem[]) => items.map((x) => <Item key={x.name} item={x} />);

const services = SERVICE_COLUMNS.map((c) => (
  <div key={c.title}>
    <p className={css.label}>{c.title}</p>
    {list(c.items)}
  </div>
));

/** Each group: its name, how many columns it takes on a wide screen, and its links. */
const GROUPS: { name: string; cols: number; body: ReactNode }[] = [
  { name: "Services", cols: 3, body: services },
  { name: "Industries", cols: 5, body: list(INDUSTRIES) },
  { name: "Resources", cols: 3, body: list(RESOURCES) },
  { name: "Company", cols: 5, body: list(COMPANY) },
];

/** The wide-screen menu. One panel at a time: hover on a mouse, tap or Enter anywhere. */
export function HeaderNav() {
  const [open, setOpen] = useState<string | null>(null);
  const wrap = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const hovering = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      wrap.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav-${open}"]`)?.focus();
      setOpen(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const enter = (name: string) => (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    hovering.current = true;
    // A short wait before the first panel, none between panels: passing over the header never flashes the menu open.
    if (open) setOpen(name);
    else timer.current = window.setTimeout(() => setOpen(name), 90);
  };
  const stay = (e: ReactPointerEvent) => e.pointerType === "mouse" && window.clearTimeout(timer.current);
  const leave = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = false;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 160);
  };

  return (
    <nav
      ref={wrap}
      className={css.nav}
      aria-label="Main"
      onPointerLeave={leave}
      onBlur={(e) => {
        if (e.relatedTarget && !wrap.current?.contains(e.relatedTarget as Node)) setOpen(null);
      }}
      onClick={(e) => {
        // Most links are sections of the home page, so following one doesn't reload: close the menu.
        if ((e.target as HTMLElement).closest("a")) setOpen(null);
      }}
    >
      {GROUPS.map(({ name, cols, body }) => (
        <div key={name}>
          <button
            type="button"
            className={css.top}
            aria-expanded={open === name}
            aria-controls={`nav-${name}`}
            onPointerEnter={enter(name)}
            // A mouse has already opened it on hover, so a click there keeps it open instead of toggling it shut.
            onClick={(e) => setOpen((o) => (o === name && !(e.detail > 0 && hovering.current) ? null : name))}
          >
            <span className={css.plus} aria-hidden="true" />
            <span className={css.topName}>{name}</span>
          </button>
          <div id={`nav-${name}`} className={css.panel} data-open={open === name} inert={open !== name} onPointerEnter={stay}>
            <div className={css.columns} style={{ "--cols": cols } as CSSProperties}>
              {body}
            </div>
          </div>
        </div>
      ))}
      <a className={css.top} href="/#pricing" onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(null)}>
        <span className={css.topName}>Pricing</span>
      </a>
    </nav>
  );
}

/** The phone menu: the same groups, one open at a time. The browser's own details element does the work. */
export function MobileNav({ onClose }: { onClose: () => void }) {
  return (
    <div
      className={css.mobile}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) onClose();
      }}
    >
      {GROUPS.map(({ name, body }) => (
        <details key={name} name="menu" className={css.group}>
          <summary>
            {name}
            <span className={css.plus} aria-hidden="true" />
          </summary>
          <div className={css.groupBody}>{body}</div>
        </details>
      ))}
      <a className={css.groupLink} href="/#pricing">
        Pricing
      </a>
    </div>
  );
}
