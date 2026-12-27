import { FOX_BOX, FOX_RATIO, FoxPaths } from "./fox";
import css from "./pixel.module.css";

/** The colour bands of the home page. Each one is a variable in globals.css, so both themes work. */
export type Tone = "cream" | "yellow" | "sage" | "beige" | "pink" | "ink";

const ROWS = 3;

/** Same seed, same edge: the server and the browser must draw the same blocks. */
function random(seed: number) {
  let a = seed * 9301 + 49297;
  return () => {
    a = (a * 1103515245 + 12345) & 0x7fffffff;
    return a / 0x7fffffff;
  };
}

type Peek = { x: number; left: boolean };

/**
 * A skyline of blocks with big foxes leaning out of it. Each fox is two blocks tall, stands on the bottom row and
 * grows out of a tower beside it. The foxes are placed first, then the rest is filled in around them.
 */
function build(cols: number, seed: number, foxes: number) {
  const next = random(seed);
  const grid = Array.from({ length: ROWS }, () => Array<boolean | null>(cols).fill(null));
  const put = (x: number, y: number, on: boolean) => {
    if (x >= 0 && x < cols) grid[y][x] = on;
  };

  const peeks: Peek[] = [];
  const room = cols / foxes;
  for (let f = 0; f < foxes; f++) {
    const left = next() < 0.5;
    const x = Math.round(f * room + 1.5 + next() * Math.max(0, room - 6));
    // Two free rows for the head, a floor under it and the tower its neck comes from.
    for (let c = x; c < x + 3; c++) {
      put(c, 0, false);
      put(c, 1, false);
      put(c, 2, true);
    }
    const tower = left ? x + 3 : x - 1;
    put(tower, 0, next() < 0.5);
    put(tower, 1, true);
    put(tower, 2, true);
    peeks.push({ x, left });
  }
  for (let x = 0; x < cols; x++) {
    grid[2][x] ??= next() < 0.7;
    grid[1][x] ??= grid[2][x] === true && next() < 0.5;
    grid[0][x] ??= grid[1][x] === true && next() < 0.3;
  }
  return { grid, peeks };
}

function Edge({ cols, seed, foxes, className }: { cols: number; seed: number; foxes: number; className: string }) {
  const { grid, peeks } = build(cols, seed, foxes);
  // One path for every block. Rows overlap by a hair so no seam shows between them.
  const blocks = grid
    .flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1.01v1.02h-1.01z` : "")))
    .join("");
  return (
    <svg className={className} viewBox={`0 0 ${cols} ${ROWS}`} aria-hidden="true" focusable="false">
      <path d={blocks} fill="currentColor" shapeRendering="crispEdges" />
      {peeks.map((p) => (
        <svg
          key={p.x}
          x={p.left ? p.x + 3.02 - FOX_RATIO * 2 : p.x - 0.02}
          y={0.06}
          width={FOX_RATIO * 2}
          height={2}
          viewBox={FOX_BOX}
        >
          <g transform={p.left ? "translate(282 0) scale(-1 1)" : undefined}>
            <FoxPaths eye="var(--edge-from)" blink={css.blink} />
          </g>
        </svg>
      ))}
    </svg>
  );
}

/** Where one colour band breaks into the next, in blocks and foxes. Goes first inside the lower band. */
export function PixelEdge({ from, seed }: { from: Tone; seed: number }) {
  return (
    <div className={css.edge} data-from={from}>
      <Edge cols={34} seed={seed} foxes={4} className={css.wide} />
      <Edge cols={13} seed={seed + 3} foxes={2} className={css.narrow} />
    </div>
  );
}
