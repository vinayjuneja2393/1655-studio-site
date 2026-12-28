"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AskAi } from "./ask-ai";
import { Chat } from "./chat";
import { FooterMark } from "./footer-mark";
import { HeaderNav, MobileNav } from "./header-nav";
import { BOOK_LABEL, CAL_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, LINKEDIN_URL, X_HANDLE, X_URL } from "./links";
import { COMPANY, INDUSTRIES, RESOURCES, SERVICE_COLUMNS, outside, type NavItem } from "./nav-data";
import s from "./site.module.css";
import { BookCta, InstagramIcon, LinkedInIcon, OUT_EASE, Roll, XIcon } from "./ui";
import { Wordmark } from "./wordmark";

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const COLS = 6;

// The animation engine arrives after the page is up. Nothing above the fold needs it.
const motionFeatures = () => import("./motion-features").then((x) => x.default);

type Theme = "dark" | "light";

/**
 * The theme is set on <html> by a tiny script in the layout before first paint (so there is no flash).
 * This button only reads it after mount and flips it; which icon shows is decided in CSS.
 */
function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const flip = () => {
    const next: Theme = (theme ?? "dark") === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("no-transitions");
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode or blocked storage: the switch still works for this visit.
    }
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => m.setAttribute("content", next === "light" ? "#ffffff" : "#000000"));
    setTheme(next);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("no-transitions")));
  };

  return (
    <button
      type="button"
      className={s.themeBtn}
      onClick={flip}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      <svg className={s.iconSun} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <svg className={s.iconMoon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </button>
  );
}


function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector("summary")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="site-menu"
          className={s.menu}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial="closed"
          animate="open"
          exit="closed"
        >
          <div className={s.menuCurtains} aria-hidden="true">
            {Array.from({ length: COLS }).map((_, i) => (
              <m.div
                key={i}
                variants={{
                  closed: { scaleY: 0, transition: { duration: 0.28, ease: CURTAIN_EASE, delay: (COLS - 1 - i) * 0.02 } },
                  open: { scaleY: 1, transition: { duration: 0.36, ease: CURTAIN_EASE, delay: i * 0.025 } },
                }}
              />
            ))}
          </div>

          <m.nav
            ref={navRef}
            className={s.menuNav}
            aria-label="Main"
            variants={{
              closed: { opacity: 0, transition: { duration: 0.12 } },
              open: { opacity: 1, transition: { duration: 0.25, ease: OUT_EASE, delay: 0.22 } },
            }}
          >
            <MobileNav onClose={onClose} />
          </m.nav>

          <m.div
            className={s.menuCta}
            onClick={onClose}
            variants={{
              closed: { opacity: 0, y: 16, transition: { duration: 0.15 } },
              open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: OUT_EASE, delay: 0.3 } },
            }}
          >
            <BookCta />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

const PRICING: NavItem = { name: "Pricing", href: "/#pricing" };

/** A footer column. Only pages that exist: the "soon" ones stay in the menu. */
function FootCol({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div className={s.footCol}>
      <p className={s.footLabel}>{title}</p>
      {items
        .filter((x) => x.href)
        .map((x) => (
          <a key={x.name} href={x.href} {...outside(x.href)}>
            {x.name}
          </a>
        ))}
    </div>
  );
}

/** The frame every page sits in: header, menu, footer and chat. Page content comes in as children, already rendered. */
export default function Site({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    menuBtn.current?.focus({ preventScroll: true });
  };

  // The Menu button only exists below 1080px. Widening the window past it would strand the menu open with no way to close it.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(width >= 1080px)");
    const onChange = () => desktop.matches && setMenuOpen(false);
    onChange();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [menuOpen]);

  return (
    <LazyMotion features={motionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <header className={`${s.header} ${menuOpen ? s.headerOpen : ""}`}>
        <a href="/" className={s.brand} aria-label="1655 Studio home">
          <Wordmark className={s.brandMark} />
        </a>

        {!menuOpen && <HeaderNav />}

        <div className={s.headerActions}>
          <ThemeToggle />
          <a className={s.headerBook} href={CAL_URL} target="_blank" rel="noopener noreferrer">
            <Roll>{BOOK_LABEL}</Roll>
          </a>
          <button
            ref={menuBtn}
            className={s.menuBtn}
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            <Roll>{menuOpen ? "Close" : "Menu"}</Roll>
            <span className={`${s.burger} ${menuOpen ? s.burgerOpen : ""}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <Menu open={menuOpen} onClose={closeMenu} />

      {children}

      <footer className={s.footer} data-tone="ink">
        <nav className={s.footNav} aria-label="Footer">
          <FootCol title="Services" items={[...SERVICE_COLUMNS.flatMap((c) => c.items).filter((x) => x.href?.startsWith("/services")), PRICING]} />
          <FootCol title="Resources" items={RESOURCES} />
          <FootCol title="1655" items={[...COMPANY, INDUSTRIES[0]]} />
          <div className={s.footCol}>
            <p className={s.footLabel}>Follow</p>
            <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label={`X, ${X_HANDLE}`}>
              <XIcon className={s.socialIcon} />X
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Instagram, ${INSTAGRAM_HANDLE}`}>
              <InstagramIcon className={s.socialIcon} />
              Instagram
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn, Vinay Juneja">
              <LinkedInIcon className={s.socialIcon} />
              LinkedIn
            </a>
          </div>
        </nav>
        <AskAi />
        <div className={s.footRow}>
          <span>© 2026 1655 Studio</span>
          <a href="/privacy">Privacy policy</a>
        </div>
        <div className={s.giant} data-footer-mark>
          <FooterMark />
        </div>
      </footer>

      <Chat />
    </MotionConfig>
    </LazyMotion>
  );
}
