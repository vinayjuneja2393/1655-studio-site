"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { OPEN_EVENT, useInvertedTheme } from "./chat-events";
import { LazyOrb } from "./lazy-orb";
import c from "./chat.module.css";

type Panel = ComponentType<{ open: boolean; close: () => void }>;

const loadPanel = () => import("./chat-panel").then((x) => x.default as Panel);

/**
 * The "Ask 1655" launcher. The window behind it loads the first time the launcher shows, or at the first press if
 * that comes sooner, so a visit that never chats never pays for it.
 */
export function Chat() {
  const [open, setOpen] = useState(false);
  const [Panel, setPanel] = useState<Panel | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const launcherTheme = useInvertedTheme();

  // The launcher waits until the visitor scrolls, so it never sits on top of the hero buttons.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The footer wordmark runs to the bottom edge, so the launcher steps aside while it's on screen.
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const mark = document.querySelector("[data-footer-mark]");
    if (!mark) return;
    const watcher = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { threshold: 0.3 });
    watcher.observe(mark);
    return () => watcher.disconnect();
  }, []);
  // Keep the bottom corner clear while it crosses a receipt or the pricing controls.
  const [overOffer, setOverOffer] = useState(false);
  useEffect(() => {
    const sections = document.querySelectorAll("#how-i-help, #pricing");
    if (!sections.length) return;
    let watcher: IntersectionObserver;
    const observe = () => {
      watcher?.disconnect();
      const active = new Set<Element>();
      watcher = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.add(entry.target);
          else active.delete(entry.target);
        }
        setOverOffer(active.size > 0);
      }, { rootMargin: `-${Math.max(0, window.innerHeight - 80)}px 0px 0px` });
      sections.forEach(section => watcher.observe(section));
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      watcher.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);
  const launcherHidden = open || !scrolled || atEnd || overOffer;

  const [shownOnce, setShownOnce] = useState(false);
  useEffect(() => {
    if (!launcherHidden) setShownOnce(true);
  }, [launcherHidden]);

  const wanted = open || shownOnce;
  useEffect(() => {
    if (!wanted || Panel) return;
    let live = true;
    loadPanel()
      .then((x) => live && setPanel(() => x))
      .catch(() => live && setOpen(false)); // Offline: let the next press try again.
    return () => {
      live = false;
    };
  }, [wanted, Panel, open]);

  // The window mounts closed and opens a frame later, so it grows out of the launcher the first time too.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!Panel) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [Panel]);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={c.launcher}
        data-hidden={launcherHidden}
        onClick={() => setOpen(true)}
        onPointerEnter={loadPanel}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={Panel ? "ai-chat" : undefined}
        aria-hidden={launcherHidden || undefined}
        aria-label="Ask 1655"
        tabIndex={launcherHidden ? -1 : 0}
      >
        <span className={c.orb} aria-hidden="true">
          {shownOnce && <LazyOrb state="composing" size={32} theme={launcherTheme} />}
        </span>
        <span className={c.launcherText} aria-hidden="true">
          Ask 1655
        </span>
      </button>

      {Panel && <Panel open={open && ready} close={close} />}
    </>
  );
}
