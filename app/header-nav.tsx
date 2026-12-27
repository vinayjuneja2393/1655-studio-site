"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { BOOK_LABEL, CAL_URL } from "./links";
import { COMPANY, INDUSTRIES, RESOURCES, SERVICE_COLUMNS, type NavItem } from "./nav-data";
import css from "./nav.module.css";
import { PixelIcon } from "./pixel-icon";
import { ArrowRight } from "./ui";

/* ---------- The menu. On a wide screen each word opens a full-width panel; on a phone the same groups fold open.
   Everything stays in the HTML while closed (hidden and inert), so crawlers and screen readers see real links. ---------- */

function Item({ item, stacked }: { item: NavItem; stacked?: boolean }) {
  const body = (
    <>
      <span className={css.icon}>
        <PixelIcon name={item.icon} />
      </span>
      <span className={css.itemText}>
        <span className={css.itemName}>{item.name}</span>
        {stacked && item.text && <span className={css.itemNote}>{item.text}</span>}
      </span>
      {item.href ? item.side && <span className={css.side}>{item.side}</span> : <span className={css.side}>soon</span>}
    </>
  );
  return item.href ? (
    <a className={css.item} href={item.href}>
      {body}
    </a>
  ) : (
    <span className={css.item} data-soon="">
      {body}
    </span>
  );
}

function IndustryCard({ i }: { i: (typeof INDUSTRIES)[number] }) {
  const body = (
    <>
      {/* A 1 KB flat PNG, scaled up on purpose, so it skips the image optimiser. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={css.cardArt} src={`/px/${i.art}.png`} alt="" width={160} height={100} loading="lazy" />
      <span className={css.itemName}>
        {i.name}
        {!i.href && <span className={css.side}>soon</span>}
      </span>
      <span className={css.itemNote}>{i.text}</span>
    </>
  );
  return i.href ? (
    <a className={css.card} href={i.href}>
      {body}
    </a>
  ) : (
    <span className={css.card} data-soon="">
      {body}
    </span>
  );
}

const BAR: Record<string, { label: string; href: string; out?: boolean }> = {
  Services: { label: "See all services", href: "/services" },
  Industries: { label: "See what changes for each one", href: "/#industries" },
  Resources: { label: "Check my website, free", href: "/tools/website-analyzer" },
  Company: { label: BOOK_LABEL, href: CAL_URL, out: true },
};

function Bar({ group }: { group: string }) {
  const { label, href, out } = BAR[group];
  return (
    <a className={css.bar} href={href} {...(out && { target: "_blank", rel: "noopener noreferrer" })}>
      {label}
      <ArrowRight />
    </a>
  );
}

const PANELS: { name: string; body: ReactNode }[] = [
  {
    name: "Services",
    body: (
      <div className={css.columns}>
        {SERVICE_COLUMNS.map((c) => (
          <div key={c.title}>
            <p className={css.label}>{c.title}</p>
            {c.items.map((x) => (
              <Item key={x.name} item={x} />
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Industries",
    body: (
      <>
        <p className={css.label}>Industries</p>
        <div className={css.cards}>
          {INDUSTRIES.map((i) => (
            <IndustryCard key={i.id} i={i} />
          ))}
        </div>
      </>
    ),
  },
  {
    name: "Resources",
    body: (
      <div className={css.split}>
        <div>
          <p className={css.label}>Resources</p>
          <div className={css.pairs}>
            {RESOURCES.map((x) => (
              <Item key={x.name} item={x} stacked />
            ))}
          </div>
        </div>
        <a className={css.feature} href="/tools/website-analyzer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={css.featureArt} src="/px/search.png" alt="" width={96} height={116} loading="lazy" />
          <span className={css.itemName}>Is your site losing people?</span>
          <span className={css.itemNote}>Paste the link. It’s free, and I don’t ask for your email.</span>
        </a>
      </div>
    ),
  },
  {
    name: "Company",
    body: (
      <>
        <p className={css.label}>Company</p>
        <div className={css.four}>
          {COMPANY.map((x) => (
            <Item key={x.name} item={x} />
          ))}
        </div>
      </>
    ),
  },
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
      {PANELS.map(({ name, body }) => (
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
            {body}
            <Bar group={name} />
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
  const groups: [string, ReactNode][] = [
    [
      "Services",
      SERVICE_COLUMNS.map((c) => (
        <div key={c.title}>
          <p className={css.label}>{c.title}</p>
          {c.items.map((x) => (
            <Item key={x.name} item={x} />
          ))}
        </div>
      )),
    ],
    ["Industries", INDUSTRIES.map((i) => <Item key={i.id} item={{ ...i, icon: "person" }} stacked />)],
    ["Resources", RESOURCES.map((x) => <Item key={x.name} item={x} stacked />)],
    ["Company", COMPANY.map((x) => <Item key={x.name} item={x} />)],
  ];
  return (
    <div
      className={css.mobile}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) onClose();
      }}
    >
      {groups.map(([name, body]) => (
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
