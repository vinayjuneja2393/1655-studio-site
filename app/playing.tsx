"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** How long a drawing runs, finished picture included, before it starts again. */
const ROUND_MS = 8800;

/**
 * Plays a drawing from the start when it scrolls into view, then again and again while it stays there. Off screen it
 * waits at the beginning. The movement itself is CSS: without this script each drawing simply plays once.
 */
export function Playing({ children, ...rest }: ComponentProps<"div"> & { "data-kind"?: string; "data-large"?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pieces = el.getAnimations({ subtree: true });
    let timer = 0;
    let on = false;

    const rewind = () => pieces.forEach((a) => (a.currentTime = 0));
    const start = () => {
      rewind();
      pieces.forEach((a) => a.play());
      timer = window.setTimeout(again, ROUND_MS);
    };
    // Fades out, starts over, fades back in.
    const again = () => {
      el.firstElementChild!.animate({ opacity: [1, 0, 0, 1], offset: [0, 0.45, 0.55, 1] }, 460);
      timer = window.setTimeout(start, 230);
    };

    const watch = new IntersectionObserver(
      ([{ isIntersecting, intersectionRatio }]) => {
        if (!isIntersecting) {
          on = false;
          clearTimeout(timer);
          pieces.forEach((a) => a.pause());
          rewind();
        } else if (!on && intersectionRatio >= 0.3) {
          on = true;
          start();
        }
      },
      { threshold: [0, 0.3] },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}
