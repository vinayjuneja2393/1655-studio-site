"use client";

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FAQ } from "./faq";
import { Chat, openChat } from "./chat";
import { STARTING_RATES } from "./home-data";
import { HowIHelp, Pricing, Services, Tools, Weeks, Work } from "./sections";
import { BlogPreview, HeaderNav, MeetVinay, ReadyCta } from "./studio";
import { BuiltFor, GlitchMark } from "./glitch-logo";
import { ASK_AI, BOOK_LABEL, CAL_URL, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, LABS, X_HANDLE, X_URL } from "./links";
import { FooterMark } from "./footer-mark";
import { Mark } from "./mark";
import { PathCheckMain } from "./path-check";
import s from "./site.module.css";
import t from "./studio.module.css";
import { Arrow, ArrowRight, InstagramIcon, OUT_EASE, PageHero, Roll, XIcon, fade, rise } from "./ui";
import { Wordmark } from "./wordmark";

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const COLS = 6;
const LOGO = 0.55;
const CURTAINS_START = LOGO + 0.04;
// Three curtains lift in turn (black, pink, yellow), each row staggered across 6 columns.
const LAYER_GAP = 0.105;
const COLUMN_GAP = 0.044;
const LIFT = 0.48;
const INTRO_DONE = CURTAINS_START + LAYER_GAP * 2 + (COLS - 1) * COLUMN_GAP + LIFT;

/** Set before first paint by the layout script when this visit has already watched the intro. */
const introSeen = () => typeof document !== "undefined" && document.documentElement.dataset.introSeen === "1";

function Intro() {
  const reduce = useReducedMotion();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (introSeen()) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem("intro", "1");
    } catch {
      // Storage blocked: the intro just plays again next time.
    }
    const t = setTimeout(() => setGone(true), INTRO_DONE * 1000 + 200);
    return () => clearTimeout(t);
  }, []);

  if (reduce || gone) return null;

  return (
    <div className={s.intro} aria-hidden="true">
      {Array.from({ length: COLS }).map((_, i) => (
        <div key={i} className={s.introCol}>
          <motion.div
            className={s.introYellow}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: LIFT, ease: CURTAIN_EASE, delay: CURTAINS_START + LAYER_GAP * 2 + i * COLUMN_GAP }}
          />
          <motion.div
            className={s.introPink}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: LIFT, ease: CURTAIN_EASE, delay: CURTAINS_START + LAYER_GAP + i * COLUMN_GAP }}
          />
          <motion.div
            className={s.introBlack}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: LIFT, ease: CURTAIN_EASE, delay: CURTAINS_START + i * COLUMN_GAP }}
          />
        </div>
      ))}
      <motion.div
        className={s.introMark}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.09, delay: LOGO }}
      >
        <div className={s.loader}>
          <GlitchMark duration={LOGO} />
          <BuiltFor />
        </div>
      </motion.div>
    </div>
  );
}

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

/** Accordion row. The answer stays in the HTML while closed (inert, not removed) so crawlers still read it. */
function FaqItem({ index, q, a }: { index: number; q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;
  return (
    <div className={s.faqItem} data-open={open}>
      <h3 className={s.faqH}>
        <button
          id={`${id}-q`}
          type="button"
          className={s.faqQ}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{q}</span>
          <span className={s.faqIcon} aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className={s.faqPanel} inert={!open}>
        <div className={s.faqPanelInner}>
          <p className={s.faqA}>{a}</p>
        </div>
      </div>
    </div>
  );
}

/** The first three questions show; the rest stay in the HTML (inert) until "More questions" opens them. */
const FAQ_SHOWN = 3;

function FaqList() {
  const [all, setAll] = useState(false);
  const opened = useRef(false);
  useEffect(() => {
    if (all && opened.current) document.getElementById(`faq-${FAQ_SHOWN}-q`)?.focus({ preventScroll: true });
  }, [all]);
  const rest = FAQ.length - FAQ_SHOWN;
  return (
    <>
      <div className={s.faq}>
        {FAQ.slice(0, FAQ_SHOWN).map((f, i) => (
          <FaqItem key={f.q} index={i} q={f.q} a={f.a} />
        ))}
        <div id="faq-more" className={s.faqMore} data-open={all} inert={!all}>
          <div className={s.faqMoreInner}>
            {FAQ.slice(FAQ_SHOWN).map((f, i) => (
              <div key={f.q} className={s.faqMoreItem} style={{ "--i": i } as CSSProperties}>
                <FaqItem index={i + FAQ_SHOWN} q={f.q} a={f.a} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        className={s.faqToggle}
        aria-expanded={all}
        aria-controls="faq-more"
        onClick={() => {
          opened.current = true;
          setAll((v) => !v);
        }}
      >
        {all ? "Show fewer" : `${rest} more questions`}
        <span className={s.faqIcon} data-open={all} aria-hidden="true" />
      </button>
    </>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button className={s.copyBtn} onClick={copy} aria-live="polite">
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

type Row = { label: string; detail: string; href?: string; copy?: boolean; newTab?: boolean };

const CONTACT: Row[] = [
  { label: "Book a call", detail: "cal.com/1655studio", href: CAL_URL },
  { label: "Talk to me", detail: `${X_HANDLE} on X`, href: X_URL },
  { label: "Email", detail: EMAIL, href: `mailto:${EMAIL}`, copy: true },
];

/* The detail matches the logo the visitor sees once the tool opens. */
const LAB_ROWS: Row[] = LABS.map((lab) => ({
  label: lab.name,
  detail: `1655/Lab-${lab.num}`,
  href: `/labs/${lab.slug}`,
  newTab: true,
}));

type LabGuide = { lede: ReactNode; steps: ReactNode[]; useFor: string };

/* What each tool is for and how it works, in three steps. Facts come from the tools themselves. */
const LAB_GUIDES: Record<string, LabGuide> = {
  shadra: {
    lede: (
      <>
        Turns a still image into <strong>moving artwork</strong> you can post or put on your site.
      </>
    ),
    steps: [
      <>
        <strong>Add your image</strong>, or start from one of 10 ready-made scenes.
      </>,
      <>
        <strong>Stack effects</strong> such as glass, halftone, dither, bloom and film grain, from more than 80 layers. Drag
        the handles on the canvas to place each one.
      </>,
      <>
        <strong>Export</strong> a PNG, an MP4 up to 1080p, or an interactive HTML page you can embed.
      </>,
    ],
    useFor: "Hero images, launch posts and course covers.",
  },
  strands: {
    lede: (
      <>
        Draws your <strong>name or logo</strong> in thousands of moving lines.
      </>
    ),
    steps: [
      <>
        <strong>Type a word</strong> in one of four typefaces, or upload your logo.
      </>,
      <>
        <strong>Pick a preset</strong>, then shuffle the colours and shape. Drag to turn it in 3D, and your cursor bends the
        lines.
      </>,
      <>
        <strong>Export</strong> a photo (PNG, JPG or WebP) or a video (MP4, WebM or GIF) at up to 60 fps.
      </>,
    ],
    useFor: "Reel intros, profile banners and title cards.",
  },
  reelsmith: {
    lede: (
      <>
        Edits a <strong>talking-head reel</strong> in your browser, captions included.
      </>
    ),
    steps: [
      <>
        <strong>Add your vertical video.</strong> It transcribes your voice in the browser, so every caption lands on the
        word you say.
      </>,
      <>
        <strong>Style it</strong> with dozens of caption looks (some sit behind you), effects, stickers, colour grades,
        transitions and Studio Sound to clean up your voice.
      </>,
      <>
        <strong>Render</strong> a 1080×1920 MP4 and download the captions as SRT or VTT. Stories mode builds Instagram Story
        sets the same way.
      </>,
    ],
    useFor: "Reels, Shorts and Story sets.",
  },
  moviq: {
    lede: (
      <>
        Turns your screenshots into a <strong>motion showcase</strong> that loops.
      </>
    ),
    steps: [
      <>
        <strong>Pick a template</strong> from 100: showreels, phone and browser mockups, 3D rings, carousels and more.
      </>,
      <>
        <strong>Drop in 3 to 16 images</strong> or clips, then set the frame (9:16 to 16:9), loop length, background, text
        and your logo.
      </>,
      <>
        <strong>Export</strong> an MP4 or WebM from 720p up to 4K at 30 or 60 fps, or save one frame as a PNG or JPEG.
      </>,
    ],
    useFor: "Portfolio reels, product launches and case study covers.",
  },
  diora: {
    lede: (
      <>
        Puts your screens on <strong>real 3D devices</strong>, as a still or a moving shot.
      </>
    ),
    steps: [
      <>
        <strong>Pick a device</strong> such as iPhone 17 or 18 Pro, Galaxy S26 Ultra, Pixel 10 Pro, iPad, MacBook, Watch
        Ultra or a browser window, then drop in a screenshot or a video.
      </>,
      <>
        <strong>Set the shot:</strong> turn the device, frame the camera, pick the light and a background, or start from one
        of 12 templates. Camera moves and a keyframe timeline animate it.
      </>,
      <>
        <strong>Export</strong> a PNG, JPG or WebP up to 5K, with a transparent background if you want one, or a WebM video up
        to 4K at 24, 30 or 60 fps.
      </>,
    ],
    useFor: "App launches, case study covers and portfolio shots.",
  },
  stipple: {
    lede: (
      <>
        Puts <strong>real-time effects</strong> on a photo or a video.
      </>
    ),
    steps: [
      <>
        <strong>Add a photo or video</strong>, or start from one of 10 sample photos or a generated background.
      </>,
      <>
        <strong>Stack up to five effects</strong> from 204, such as dither, halftone, ASCII, glitch, blur and light. Turn
        on Breathe, Pulse or Flow to animate them, or wire them together in the graph view.
      </>,
      <>
        <strong>Export</strong> a PNG, JPG or WebP up to 4K, or an MP4 or WebM video up to 60 fps that loops cleanly.
      </>,
    ],
    useFor: "Post graphics, reel covers and textured hero images.",
  },
  foilpop: {
    lede: (
      <>
        Designs a <strong>3D foil card pack</strong> you tear open, with cards that burst out.
      </>
    ),
    steps: [
      <>
        <strong>Design the pack:</strong> its name, labels, mascot and colours, and 1 to 8 cards, each with its own name,
        type, character and rarity.
      </>,
      <>
        <strong>Tear it open</strong> by dragging across the top. A rainbow pours out, the cards burst up and settle into a
        row, and the foil shifts as you move over them.
      </>,
      <>
        <strong>Export</strong> a PNG or JPG up to 4K, with a transparent background if you want one, or an MP4 or WebM of the
        whole reveal at 30 or 60 fps, in landscape, Reels, square or 4:5.
      </>,
    ],
    useFor: "Launch teasers, giveaway reveals and product drop posts.",
  },
};

/* Booking isn't a row here: it's the button under the list, so the menu offers it once. */
const MENU: Row[] = [
  { label: "Services", detail: "Home base · Sales pages · Emails · Platforms", href: "/services" },
  { label: "Pricing", detail: STARTING_RATES, href: "/#pricing" },
  { label: "Bio link audit", detail: "Free · 1 minute · fix plan", href: "/check" },
  { label: "Blog", detail: "Notes on selling without DMs", href: "/blog" },
  ...CONTACT.slice(1),
  { label: "AI Labs", detail: LABS.map((lab) => lab.name).join(", "), href: "/labs" },
];

function RowLink({ row, onClick }: { row: Row; onClick?: () => void }) {
  const body = (
    <>
      <span className={s.rowLabel}>{row.label}</span>
      <span className={s.rowDetail}>{row.detail}</span>
      {!row.href ? <span /> : row.copy ? <span className={s.copySlot} /> : <Arrow />}
    </>
  );
  if (!row.href) return <div className={s.rowStatic}>{body}</div>;
  const newTab = row.newTab || row.href.startsWith("http");
  return (
    <a
      className={s.rowLink}
      href={row.href}
      onClick={onClick}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {body}
    </a>
  );
}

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
        <motion.div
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
              <motion.div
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
                <motion.div
                  variants={{
                    closed: { y: "110%", transition: { duration: 0.18 } },
                    open: { y: "0%", transition: { duration: 0.5, ease: OUT_EASE, delay: 0.22 + i * 0.045 } },
                  }}
                >
                  <RowLink row={row} onClick={onClose} />
                </motion.div>
              </div>
            ))}
          </nav>

          <motion.a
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
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const HEADLINE = [
  { text: "Your content", pink: false },
  { text: "sells.", pink: false, mark: "circle" },
  { text: "Your page", pink: false, mark: "underline" },
  { text: "should too.", pink: true },
] as const;

/** The hero's marked words. They draw once the lines have risen, since the rise mask would clip them. */
function HeadlineLine({ line, risen }: { line: (typeof HEADLINE)[number]; risen: boolean }) {
  if (!("mark" in line)) return line.text;
  if (line.mark === "circle")
    return (
      <Mark kind="circle" play={risen} delay={0.1}>
        {line.text}
      </Mark>
    );
  return (
    <>
      Your{" "}
      <Mark kind="underline" play={risen} delay={0.55}>
        page
      </Mark>
    </>
  );
}

const LABS_HEADLINE = [
  { text: "AI", pink: false },
  { text: "Labs.", pink: true },
];

function LabsList({ title }: { title: string }) {
  return (
    <section id="labs" className={s.list} aria-labelledby="labs-title">
      <h2 id="labs-title" className={s.listTitle}>
        {title}
      </h2>
      <div className={s.rows}>
        {LABS.map((lab, i) => {
          const guide = LAB_GUIDES[lab.slug];
          return (
            <div key={lab.slug}>
              <RowLink row={LAB_ROWS[i]} />
              {guide && (
                <div className={s.labGuide}>
                  <div className={s.labIntro}>
                    <p className={s.labLede}>{guide.lede}</p>
                    <p className={s.labFor}>
                      <b>Use it for:</b> {guide.useFor}
                    </p>
                    <a className={s.ctaGhost} href={`/labs/${lab.slug}`} target="_blank" rel="noopener noreferrer">
                      <Roll>{`Open ${lab.name}`}</Roll>
                      <ArrowRight />
                    </a>
                  </div>
                  <div>
                    <p className={s.labStepsTitle}>How it works</p>
                    <ol className={s.labSteps} role="list">
                      {guide.steps.map((step, n) => (
                        <li key={n}>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function HomeMain() {
  const reduce = useReducedMotion();
  // Keep the existing reduced-motion timing independent of the shorter curtain sequence.
  const base = introSeen() ? 0.1 : reduce ? 3.56 : INTRO_DONE - 0.76;
  const [risen, setRisen] = useState(false);
  return (
    <main>
      <section className={s.hero}>
        <h1
          className={s.homeTitle}
          data-risen={risen || undefined}
          aria-label={HEADLINE.map((l) => l.text).join(" ")}
        >
          {HEADLINE.map((l, i) => (
            <span key={l.text} className={s.lineMask}>
              <motion.span
                className={`${s.line} ${l.pink ? s.pinkText : ""}`}
                {...rise(base + i * 0.07)}
                onAnimationComplete={i === HEADLINE.length - 1 ? () => setRisen(true) : undefined}
              >
                <HeadlineLine line={l} risen={risen} />
              </motion.span>
            </span>
          ))}
        </h1>

        <div className={s.heroFoot}>
          <motion.p className={s.lede} {...fade(base + 0.35)}>
            I build sales pages for creators, coaches and consultants. I write the copy and set up checkout and emails
            so buyers can book or pay straight from your bio link.
          </motion.p>

          <div className={s.heroActions}>
            <motion.a
              className={s.cta}
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              {...fade(base + 0.45)}
            >
              <Roll>{BOOK_LABEL}</Roll>
              <span className={s.ctaIcon}>
                <Arrow />
              </span>
            </motion.a>
            <motion.a className={s.ctaGhost} href="/check" {...fade(base + 0.5)}>
              <Roll>Audit my bio link</Roll>
              <ArrowRight />
            </motion.a>
            <motion.p className={s.ctaNote} {...fade(base + 0.55)}>
              30 minutes. Within 24 hours of booking, a video of what’s costing you buyers.
            </motion.p>
          </div>
        </div>
      </section>

      <HowIHelp surface="warm" />
      <Services surface="soft" />
      <Work surface="base" />
      <Pricing surface="warm" />
      <Weeks surface="base" />
      <MeetVinay surface="soft" />
      <Tools surface="sun" />
      <BlogPreview surface="base" />

      <section id="faq" className={s.list} data-surface="warm" aria-labelledby="faq-title">
        <p className={s.listTitle}>FAQs</p>
        <div className={t.sectionHead}>
          <h2 id="faq-title" className={t.bigTitle}>
            Frequently asked <Mark kind="underline">questions.</Mark>
          </h2>
        </div>
        <FaqList />
      </section>

      <ReadyCta surface="invert" />

      <section id="contact" className={s.list} data-surface="base" aria-labelledby="contact-title">
        <h2 id="contact-title" className={s.listTitle}>
          Get in touch
        </h2>
        <div className={s.rows}>
          {CONTACT.map((row) => (
            <div key={row.label} className={s.rowWrap}>
              <RowLink row={row} />
              {row.copy && <CopyEmail />}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function LabsMain() {
  return (
    <main>
      <PageHero
        lines={LABS_HEADLINE}
        lede="Free tools from the studio. Each one runs in your browser, with no sign-up and nothing to install, and opens in its own tab."
      />
      <LabsList title="Tools" />
    </main>
  );
}

export default function Site({
  page = "home",
  children,
}: {
  page?: "home" | "labs" | "check" | "inner";
  children?: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const home = page === "home";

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
    <MotionConfig reducedMotion="user">
      {home && <Intro />}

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

      {home ? <HomeMain /> : page === "labs" ? <LabsMain /> : page === "check" ? <PathCheckMain /> : children}

      <footer className={s.footer}>
        <div className={s.footTop}>
          <div className={s.footIntro}>
            <p className={s.footPitch}>
              Your content sells.
              <br />
              Your page should too.
            </p>
            <div className={s.footCol}>
              <p className={s.footLabel}>Ask your AI about 1655</p>
              <div className={s.askAi}>
                {ASK_AI.map(({ name, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask ${name} about 1655 (opens in a new tab)`}
                  >
                    {name}
                    <Arrow />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <nav className={s.footNav} aria-label="Footer">
            <div className={s.footCol}>
              <p className={s.footLabel}>Start</p>
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
              <a href="/check">Audit my bio link</a>
            </div>
            <div className={s.footCol}>
              <p className={s.footLabel}>Studio</p>
              <a href="/services">Services</a>
              <a href="/#work">Work</a>
              <a href="/#pricing">Pricing</a>
              <a href="/#how-it-works">How it works</a>
              <a href="/blog">Blog</a>
              <a href="/#faq">FAQs</a>
              <a href="/labs">AI Labs</a>
            </div>
            <div className={s.footCol}>
              <p className={s.footLabel}>Contact</p>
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
            </div>
          </nav>
        </div>
        <div className={s.footRow}>
          <span>© 2026 1655 Studio</span>
        </div>
        <div className={s.giant} data-footer-mark>
          <FooterMark />
        </div>
      </footer>

      <Chat />
    </MotionConfig>
  );
}
