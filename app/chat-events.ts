"use client";

import { useEffect, useState } from "react";
import type { OrbTheme } from "thinking-orbs";

export const OPEN_EVENT = "1655:open-chat";

/** Opens the 1655 chat from anywhere on the page. */
export function openChat() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** The launcher is filled with the text colour, so its orb needs the opposite palette to the page. */
export function useInvertedTheme() {
  const [theme, setTheme] = useState<OrbTheme>("light");
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.dataset.theme === "light" ? "dark" : "light");
    read();
    const watcher = new MutationObserver(read);
    watcher.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watcher.disconnect();
  }, []);
  return theme;
}
