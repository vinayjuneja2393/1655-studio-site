"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AskAi } from "./ask-ai";
import { Chat } from "./chat";
import { openChat } from "./chat-events";
import { FooterMark } from "./footer-mark";
import { HeaderNav } from "./header-nav";
import { PLANS, money } from "./home-data";
import { BOOK_LABEL, CAL_URL, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, LABS, LINKEDIN_URL, WHATSAPP_URL, X_HANDLE, X_URL } from "./links";
import { CONTACT, RowLink, type Row } from "./rows";
import s from "./site.module.css";
import { SITE_TOOLS, TOOLS_PAGE } from "./tools-data";
import { Arrow, InstagramIcon, LinkedInIcon, OUT_EASE, Roll, XIcon } from "./ui";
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

const MENU: Row[] = [
  { label: "Services", detail: "Build · Grow · Sprint · Sales pages · Emails · Platforms", href: "/services" },
  { label: "Pricing", detail: PLANS.map((p) => `${p.name} from ${money(p.price)}`).join(" · "), href: "/#pricing" },
  { label: "Free tools", detail: "Platform picker · Website and SEO checks", href: TOOLS_PAGE.path },
  { label: "Blog", detail: "Notes on selling without DMs", href: "/blog" },
  ...CONTACT.slice(1),
  { label: "AI Labs", detail: LABS.map((lab) => lab.name).join(", "), href: "/labs" },
];

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector("a")?.focus({ preventScroll: true });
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
                  closed: { scaleY: 0, transition: { duration: 0.32, ease: CURTAIN_EASE, delay: (COLS - 1 - i) * 0.025 } },
                  open: { scaleY: 1, transition: { duration: 0.45, ease: CURTAIN_EASE, delay: i * 0.035 } },
                }}
              />
            ))}
          </div>

          <nav ref={navRef} className={s.rows}>
            {MENU.map((row, i) => (
              <div key={row.label} className={s.rowMask}>
                <m.div
                  variants={{
                    closed: { y: "110%", transition: { duration: 0.18 } },
                    open: { y: "0%", transition: { duration: 0.5, ease: OUT_EASE, delay: 0.22 + i * 0.045 } },
                  }}
                >
                  <RowLink row={row} onClick={onClose} />
                </m.div>
              </div>
            ))}
          </nav>

          <m.a
            className={s.menuCta}
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            variants={{
              closed: { opacity: 0, y: 16, transition: { duration: 0.15 } },
              open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: OUT_EASE, delay: 0.22 + MENU.length * 0.045 } },
            }}
          >
            <Roll>{BOOK_LABEL}</Roll>
            <span className={s.ctaIcon}>
              <Arrow />
            </span>
          </m.a>
        </m.div>
      )}
    </AnimatePresence>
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
            <Roll>Book a call</Roll>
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

      <footer className={s.footer}>
        <AskAi />
        <div className={s.footTop}>
          <p className={s.footPitch}>
            Your content sells.
            <br />
            Your page should too.
          </p>
          <nav className={s.footNav} aria-label="Footer">
            <div className={s.footCol}>
              <p className={s.footLabel}>Free tools</p>
              {SITE_TOOLS.map((tool) => (
                <a key={tool.path} href={tool.path}>
                  {tool.name.replace("Website ", "").replace(/^./, (c) => c.toUpperCase())}
                </a>
              ))}
              <a href="/check">Bio link audit</a>
            </div>
            <div className={s.footCol}>
              <p className={s.footLabel}>Studio</p>
              <a href="/services">Services</a>
              <a href="/websites-for-coaches">Websites for coaches</a>
              <a href="/about">About</a>
              <a href="/#work">Work</a>
              <a href="/#pricing">Pricing</a>
              <a href="/#how-it-works">How it works</a>
              <a href="/blog">Blog</a>
              <a href="/#faq">FAQs</a>
              <a href="/labs">AI Labs</a>
            </div>
            <div className={s.footCol}>
              <p className={s.footLabel}>Contact</p>
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp me
              </a>
              <a href={`mailto:${EMAIL}`}>Email me</a>
              <button type="button" onClick={openChat}>
                Chat with 1655
              </button>
            </div>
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
        </div>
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
