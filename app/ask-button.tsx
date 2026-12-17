"use client";

import { openChat, useInvertedTheme } from "./chat-events";
import { LazyOrb } from "./lazy-orb";
import t from "./studio.module.css";
import { ArrowRight } from "./ui";

/** Opens the chat. Outlined next to a pink Book button; solid where it's the section's main action. */
export function AskButton({ label = "Ask 1655", solid }: { label?: string; solid?: boolean }) {
  const inverted = useInvertedTheme();
  return (
    <button type="button" className={t.askBtn} data-solid={solid || undefined} onClick={openChat}>
      <LazyOrb state="composing" size={20} theme={solid ? inverted : "auto"} />
      <span className={t.askLabel}>{label}</span>
      <ArrowRight />
    </button>
  );
}
