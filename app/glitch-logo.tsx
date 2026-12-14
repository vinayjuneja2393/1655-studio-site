"use client";

import { useEffect, useState } from "react";
import s from "./site.module.css";

const MARKS = [1, 2, 3, 4].map((n) => `/intro/${n}.svg`);

/** Cycles the four wordmark frames, with a short slice-and-split glitch on the final swap. */
export function GlitchMark({ duration }: { duration: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const step = duration / MARKS.length;
    const timers = MARKS.slice(1).map((_, k) => setTimeout(() => setI(k + 1), (k + 1) * step * 1000));
    return () => timers.forEach(clearTimeout);
  }, [duration]);

  return (
    <div className={s.mark} aria-hidden="true">
      {/* Every frame stays mounted so all four are fetched up front and swaps never wait on the network. */}
      {MARKS.map((src, k) => (
        <img key={src} src={src} alt="" className={s.markFrame} style={{ opacity: k === i ? 1 : 0 }} />
      ))}
      {i === MARKS.length - 1 && (
        <div className={s.markGlitch}>
          {/* Ghosts are solid brand colour cut to the frame's shape, so the split shows true pink and yellow. */}
          <div className={s.markGhostA} style={{ maskImage: `url(${MARKS[i]})` }} />
          <div className={s.markGhostB} style={{ maskImage: `url(${MARKS[i]})` }} />
          <img src={MARKS[i]} alt="" className={s.markSlice} />
        </div>
      )}
    </div>
  );
}

export function BuiltFor() {
  return (
    <div className={s.builtFor}>
      <span className={s.builtLabel}>Built for</span>
      <span className={s.builtWord}>Creators · Coaches · Consultants</span>
    </div>
  );
}
