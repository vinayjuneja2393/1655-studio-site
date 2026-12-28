import type { CSSProperties, ReactNode } from "react";
import { Playing } from "./playing";
import c from "./scenes.module.css";

/*
 * One small drawing per service, showing the job being done. Plain SVG moved by CSS (scenes.module.css).
 * Everything sits in its finished place by default, so with reduced motion you simply see the end.
 * Each one ends with a pen mark, the same pen that marks the headlines.
 */

export type SceneKind = "website" | "bio" | "sales" | "emails" | "platforms" | "move" | "search";

/** When a piece starts to move, in seconds, plus anything else its movement needs. */
const at = (d: number, more: Record<string, string | number> = {}) => ({ "--d": `${d}s`, ...more }) as CSSProperties;

/** The window every scene is drawn in. */
function Frame({ x = 50, y = 40, w = 300, h = 240, children }: { x?: number; y?: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect className={c.card} x={x} y={y} width={w} height={h} rx={16} />
      <path className={c.line} d={`M${x} ${y + 30}H${x + w}`} />
      {[0, 1, 2].map((i) => (
        <circle key={i} className={c.ink} cx={x + 18 + i * 13} cy={y + 15} r={3.6} />
      ))}
      {children}
    </g>
  );
}

const Pen = ({ d, delay, color }: { d: string; delay: number; color?: "leaf" | "yellow" }) => (
  <path className={c.pen} data-color={color} d={d} pathLength={1} style={at(delay)} />
);

function Website() {
  return (
    <Frame>
      <g className={c.drop} style={at(0.2)}>
        <rect className={c.pink} x={68} y={84} width={16} height={16} rx={4} />
        <path className={c.bar} d="M250 92H270M282 92H302M314 92H332" strokeWidth={5} />
      </g>
      <path className={`${c.bar} ${c.drop}`} style={at(0.7)} d="M74 128H190" strokeWidth={15} />
      <path className={`${c.bar} ${c.drop}`} style={at(0.95)} d="M74 152H160" strokeWidth={15} />
      <g className={c.drop} style={at(1.4)}>
        <rect className={c.sage} x={218} y={114} width={114} height={84} rx={10} />
        <circle className={c.yellow} cx={304} cy={138} r={11} />
        <path className={c.ink} d="M218 190l32-36 24 26 16-15 42 33v0a10 10 0 0 1-10 0H228a10 10 0 0 1-10-8Z" />
      </g>
      <g className={c.press} style={at(1.8)}>
        <rect className={c.button} x={67} y={176} width={92} height={28} rx={14} />
        <text className={c.small} x={113} y={195} textAnchor="middle">
          Book a call
        </text>
      </g>
      {[68, 159, 250].map((x, i) => (
        <rect key={x} className={`${c.blush} ${c.drop}`} style={at(2.2 + i * 0.18)} x={x} y={222} width={82} height={42} rx={8} />
      ))}
      <path className={`${c.cursor} ${c.point}`} style={at(2.6, { "--x": "120px", "--y": "74px" })} d="M136 192l6 25 6-9 11-1Z" />
      <Pen d="M118 170C86 166 58 174 56 190s34 24 66 22 48-14 44-26-34-22-70-16" delay={4.1} />
    </Frame>
  );
}

function Bio() {
  return (
    <g>
      <rect className={c.card} x={128} y={22} width={144} height={276} rx={24} />
      <circle className={c.pink} cx={200} cy={62} r={17} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} className={`${c.stub} ${c.leave}`} style={at(0.1 + i * 0.07)} x={146} y={92 + i * 27} width={108} height={18} rx={9} />
      ))}
      <path className={`${c.bar} ${c.arrive}`} style={at(2.1)} d="M152 102H246M152 121H218" strokeWidth={12} />
      <rect className={`${c.sage} ${c.arrive}`} style={at(2.35)} x={146} y={140} width={108} height={46} rx={9} />
      <text className={`${c.price} ${c.arrive}`} style={at(2.6)} x={200} y={218} textAnchor="middle">
        $1,200
      </text>
      <g className={c.arrive} style={at(2.85)}>
        <rect className={c.button} x={146} y={236} width={108} height={32} rx={16} />
        <text className={c.small} x={200} y={257} textAnchor="middle">
          Book a call
        </text>
      </g>
      <Pen d="M204 192c-36-3-56 6-56 20s30 20 60 18 50-12 46-25-30-18-66-11" delay={4.2} />
    </g>
  );
}

function Sales() {
  return (
    <g>
      <defs>
        <clipPath id="scene-sales">
          <rect x={92} y={24} width={216} height={272} rx={16} />
        </clipPath>
      </defs>
      <rect className={c.card} x={90.5} y={22.5} width={219} height={275} rx={17} />
      <g clipPath="url(#scene-sales)">
        <g className={c.scroll}>
          <path className={c.bar} d="M114 60H268M114 82H226" strokeWidth={14} />
          <path className={c.thin} d="M112 108H284M112 122H270M112 136H278" />
          <rect className={c.blush} x={92} y={160} width={216} height={122} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle className={c.pink} cx={122} cy={188 + i * 32} r={9} />
              <path className={c.bar} d={`M144 ${188 + i * 32}H${[270, 246, 262][i]}`} strokeWidth={7} />
            </g>
          ))}
          <path className={c.bar} d="M114 316H196" strokeWidth={14} />
          {[112, 206].map((x) => (
            <g key={x}>
              <rect className={c.sage} x={x} y={340} width={84} height={66} rx={10} />
              <path className={c.thin} d={`M${x + 14} 378H${x + 66}M${x + 14} 391H${x + 50}`} />
              <circle className={c.ink} cx={x + 20} cy={358} r={6} />
            </g>
          ))}
          <text className={c.price} x={200} y={466} textAnchor="middle" style={{ fontSize: 42 }}>
            $1,200
          </text>
          <g className={c.tap}>
            <rect className={c.button} x={128} y={490} width={144} height={42} rx={21} />
            <text className={c.label} x={200} y={517} textAnchor="middle">
              Pay
            </text>
          </g>
        </g>
      </g>
      <g className={c.stamp} style={at(5.9)}>
        <text className={c.hand} x={300} y={84} textAnchor="middle" transform="rotate(-9 300 84)">
          Paid!
        </text>
      </g>
      <Pen d="M262 100c24-8 52-12 82-13" delay={6.3} />
    </g>
  );
}

const MAILS = [
  ["Day 0", "Welcome"],
  ["Day 2", "Your story"],
  ["Day 4", "The offer"],
  ["Day 7", "Last call"],
];

function Emails() {
  return (
    <g>
      {MAILS.map(([day, label], i) => (
        <g key={day} className={c.slide} style={at(0.3 + i * 0.95)}>
          <rect className={c.card} x={56} y={34 + i * 65} width={288} height={54} rx={14} />
          <rect className={i === 2 ? c.pink : c.sage} x={70} y={47 + i * 65} width={40} height={28} rx={5} />
          <path className={c.line} d={`M71 ${49 + i * 65}l19 14 19-14`} />
          <text className={c.day} x={126} y={67 + i * 65}>
            {day}
          </text>
          <text className={c.label} x={182} y={67 + i * 65}>
            {label}
          </text>
        </g>
      ))}
      <Pen d="M306 254l9 10 20-25" delay={4.6} color="leaf" />
      <Pen d="M180 208c26-5 56-6 84-3" delay={5.1} color="yellow" />
    </g>
  );
}

const NODES = [
  { x: 82, y: 66, label: "Your page" },
  { x: 318, y: 66, label: "Checkout" },
  { x: 82, y: 254, label: "Emails" },
  { x: 318, y: 254, label: "Members" },
];

function Platforms() {
  return (
    <g>
      {NODES.map((n, i) => (
        <path key={n.label} className={c.wire} pathLength={1} style={at(0.8 + i * 0.35)} d={`M200 160L${n.x} ${n.y}`} />
      ))}
      {NODES.map((n, i) => (
        <circle
          key={n.label}
          className={`${c.yellow} ${c.pulse}`}
          style={at(2.4 + i * 0.5, { "--x": `${n.x - 200}px`, "--y": `${n.y - 160}px` })}
          cx={200}
          cy={160}
          r={8}
        />
      ))}
      {NODES.map((n, i) => (
        <g key={n.label} className={c.pop} style={at(0.95 + i * 0.35)}>
          <rect className={c.card} x={n.x - 60} y={n.y - 24} width={120} height={48} rx={14} />
          <text className={c.label} x={n.x} y={n.y + 6} textAnchor="middle">
            {n.label}
          </text>
        </g>
      ))}
      <g className={c.pop} style={at(0.2)}>
        <circle className={c.core} cx={200} cy={160} r={52} />
        <text className={c.label} data-on="pink" x={200} y={156} textAnchor="middle">
          Your
        </text>
        <text className={c.label} data-on="pink" x={200} y={176} textAnchor="middle">
          course
        </text>
      </g>
      <Pen d="M196 98c-44-2-66 28-64 64s32 60 70 58 66-30 64-64-34-62-82-54" delay={5} color="yellow" />
    </g>
  );
}

function Move() {
  const tiles = [
    { x: 46, y: 118, tone: c.blush },
    { x: 100, y: 118, tone: c.sage },
    { x: 46, y: 176, tone: c.yellow },
    { x: 100, y: 176, tone: c.pink },
  ];
  return (
    <g>
      <rect className={c.ghost} x={26} y={76} width={146} height={164} rx={16} />
      <text className={c.label} x={99} y={58} textAnchor="middle">
        Old site
      </text>
      <Frame x={228} y={76} w={146} h={164} />
      <text className={c.label} x={301} y={58} textAnchor="middle">
        New site
      </text>
      {tiles.map((t, i) => (
        <g key={i} className={c.hop} style={at(0.7 + i * 0.75)}>
          <rect className={`${c.tile} ${t.tone}`} x={t.x + 202} y={t.y} width={48} height={48} rx={9} />
        </g>
      ))}
      <text className={c.label} x={200} y={280} textAnchor="middle">
        yourname.com
      </text>
      <Pen d="M146 292c34-6 72-7 108-3" delay={4.6} />
    </g>
  );
}

function Search() {
  return (
    <g>
      <rect className={c.card} x={42} y={34} width={316} height={52} rx={26} />
      <circle className={c.glass} cx={70} cy={58} r={8.5} />
      <path className={c.glass} d="M76.5 64.5l7 7" />
      <g className={c.type}>
        <text className={c.label} x={98} y={66}>
          coach for new managers
        </text>
      </g>
      <g className={c.drop} style={at(2)}>
        <rect className={c.card} x={42} y={106} width={316} height={176} rx={18} />
        <text className={c.day} x={64} y={140}>
          AI answer
        </text>
      </g>
      {[288, 262, 300].map((x2, i) => (
        <path key={x2} className={`${c.bar} ${c.grow}`} style={at(2.4 + i * 0.3)} d={`M68 ${164 + i * 20}H${x2}`} strokeWidth={8} />
      ))}
      <g className={c.pop} style={at(3.6)}>
        <rect className={c.blush} x={62} y={230} width={148} height={34} rx={17} />
        <circle className={c.pink} cx={80} cy={247} r={7} />
        <text className={c.label} x={96} y={252.5}>
          yourname.com
        </text>
      </g>
      <Pen d="M138 222c-44-4-88 6-88 25s50 26 96 24 80-12 76-28-52-24-106-16" delay={4.5} />
    </g>
  );
}

const SCENES: Record<SceneKind, { draw: () => ReactNode; label: string }> = {
  website: { draw: Website, label: "A web page puts itself together, then someone books a call" },
  bio: { draw: Bio, label: "A list of seven links turns into one page with an offer, a price and one button" },
  sales: { draw: Sales, label: "A sales page scrolls from the promise to the price, then gets paid" },
  emails: { draw: Emails, label: "Four emails arrive over a week: a welcome, your story, the offer and a last call" },
  platforms: { draw: Platforms, label: "Your course in the middle, connected to your page, checkout, emails and members" },
  move: { draw: Move, label: "Pages hop from an old site to a new one while the address stays the same" },
  search: { draw: Search, label: "Someone asks a question and the AI answer names your site" },
};

export function Scene({ kind, large }: { kind: SceneKind; large?: boolean }) {
  const { draw: Draw, label } = SCENES[kind];
  return (
    <Playing className={c.scene} data-kind={kind} data-large={large || undefined}>
      <svg viewBox="0 0 400 320" role="img" aria-label={label}>
        <Draw />
      </svg>
    </Playing>
  );
}
