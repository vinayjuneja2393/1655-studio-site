"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { ThinkingOrbProps } from "thinking-orbs";

/** The animated orb, fetched after the page is up. Its space is held from the start, so nothing moves when it lands. */
export function LazyOrb(props: Pick<ThinkingOrbProps, "state" | "size" | "theme">) {
  const [Orb, setOrb] = useState<ComponentType<ThinkingOrbProps> | null>(null);
  useEffect(() => {
    let live = true;
    import("thinking-orbs").then((x) => live && setOrb(() => x.ThinkingOrb)).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return (
    <span style={{ display: "grid", flexShrink: 0, width: props.size, height: props.size }} aria-hidden="true">
      {Orb && <Orb {...props} />}
    </span>
  );
}
