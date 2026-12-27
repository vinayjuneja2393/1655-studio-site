import type { CSSProperties } from "react";
import { FoxPaths } from "./fox";
import css from "./home.module.css";

/**
 * The logo's fox, cut into pieces. Each piece is x, y and size in the logo's own units. The grid was solved so the eye
 * sits whole inside one big piece and the outline leaves no slivers. The gap is 9.8 units: 16px on a phone, 24px on a laptop.
 */
const EYE = [151.5, 144.9, 63.8];
const SMALL = 27;
const PIECES = [
  EYE,
  ...[
    [4.3, 144.9], [4.3, 181.7], [4.3, 218.5],
    [41.1, 144.9], [41.1, 181.7], [41.1, 218.5],
    [77.9, 108.1], [77.9, 144.9], [77.9, 181.7], [77.9, 218.5],
    [114.7, 71.3], [114.7, 108.1], [114.7, 144.9], [114.7, 181.7], [114.7, 218.5],
    [151.5, 71.3], [151.5, 108.1], [151.5, 218.5],
    [188.3, 218.5], [188.3, 255.3],
    [225.1, 181.7], [225.1, 218.5], [225.1, 255.3],
    [261.9, 218.5],
  ].map(([x, y]) => [x, y, SMALL]),
];

/** The pieces start pushed apart from the middle and pull together once, when the page opens. */
export function FoxPuzzle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="6.5 59 276.5 209" aria-hidden="true" focusable="false">
      <defs>
        <g id="fox-whole">
          <FoxPaths />
        </g>
        {PIECES.map(([x, y, size], i) => (
          <clipPath key={i} id={`fox-${i}`}>
            <rect x={x} y={y} width={size} height={size} rx={4.5} />
          </clipPath>
        ))}
      </defs>
      {PIECES.map(([x, y, size], i) => {
        const dx = x + size / 2 - 150;
        const dy = y + size / 2 - 175;
        const style = {
          "--x": `${(dx * 0.42).toFixed(1)}px`,
          "--y": `${(dy * 0.42).toFixed(1)}px`,
          "--d": `${Math.round(Math.hypot(dx, dy) * 1.6)}ms`,
        } as CSSProperties;
        return (
          <g key={i} className={css.piece} style={style}>
            <use href="#fox-whole" clipPath={`url(#fox-${i})`} />
          </g>
        );
      })}
    </svg>
  );
}
