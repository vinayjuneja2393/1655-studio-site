// Cover art for the blog, drawn in SVG so it stays sharp at card and article size.
// Ink lines on the post's colour, white phone screens. The cover is aria-hidden: the title says it all.
import type { ComponentType } from "react";
import t from "./studio.module.css";

const LINKS = ["Podcast", "Free guide", "YouTube", "10% off code", "My program", "Work with me", "Newsletter", "Book a call", "Old thing (2023)"];

/** One bio link, nine buttons, next to one page with one button. */
function BioLinkArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="52" y="28" width="124" height="256" rx="18" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <rect x="98" y="38" width="32" height="6" rx="3" fill="currentColor" />
        <circle cx="114" cy="64" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
        {LINKS.map((label, i) => (
          <g key={label}>
            <rect x="64" y={84 + i * 21} width="100" height="16" rx="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <text x="114" y={95.5 + i * 21} textAnchor="middle" fontSize="8" fontWeight="500">
              {label}
            </text>
          </g>
        ))}
      </g>
      <path d="M186 150c10-8 22-9 34-2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M212 140l9 9-12 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g className={t.artFront}>
        <rect x="228" y="28" width="124" height="256" rx="18" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <rect x="274" y="38" width="32" height="6" rx="3" fill="currentColor" />
        <text x="242" y="78" fontSize="14" fontWeight="800" letterSpacing="-0.4">
          For coaches
        </text>
        <text x="242" y="95" fontSize="14" fontWeight="800" letterSpacing="-0.4">
          done with DMs.
        </text>
        <rect x="242" y="108" width="96" height="4" rx="2" fill="currentColor" opacity="0.25" />
        <rect x="242" y="117" width="74" height="4" rx="2" fill="currentColor" opacity="0.25" />
        <text x="242" y="142" fontSize="9" fontWeight="600">
          ★★★★★
        </text>
        <text x="290" y="142" fontSize="7.5" opacity="0.7">
          real reviews
        </text>
        <rect x="242" y="156" width="96" height="30" rx="15" fill="currentColor" />
        <text x="290" y="175" textAnchor="middle" fontSize="10" fontWeight="700" className={t.artPaper}>
          Start here →
        </text>
        <rect x="242" y="206" width="96" height="58" rx="8" fill="currentColor" opacity="0.08" />
      </g>
    </>
  );
}

/** A phone that runs past the bottom edge, with the fold marked at 600px. */
function FirstScreenArt() {
  return (
    <>
      <g className={t.artFront}>
        <rect x="128" y="22" width="144" height="320" rx="20" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <rect x="182" y="32" width="36" height="6" rx="3" fill="currentColor" />
        <circle cx="146" cy="58" r="5" fill="currentColor" />
        <rect x="236" y="55" width="20" height="2.5" rx="1" fill="currentColor" />
        <rect x="236" y="61" width="20" height="2.5" rx="1" fill="currentColor" />
        <text x="142" y="90" fontSize="14" fontWeight="800" letterSpacing="-0.4">
          You earn well.
        </text>
        <text x="142" y="107" fontSize="14" fontWeight="800" letterSpacing="-0.4">
          Still feel behind?
        </text>
        <rect x="142" y="118" width="108" height="4" rx="2" fill="currentColor" opacity="0.25" />
        <rect x="142" y="127" width="84" height="4" rx="2" fill="currentColor" opacity="0.25" />
        <circle cx="148" cy="146" r="6" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="158" cy="146" r="6" fill="currentColor" opacity="0.35" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="168" cy="146" r="6" fill="currentColor" opacity="0.5" stroke="currentColor" strokeWidth="1.2" />
        <text x="180" y="149" fontSize="7.5" opacity="0.75">
          ★★★★★ reviews
        </text>
        <rect x="142" y="164" width="116" height="26" rx="13" fill="currentColor" />
        <text x="200" y="181" textAnchor="middle" fontSize="10" fontWeight="700" className={t.artPaper}>
          Book a call
        </text>
        <g opacity="0.3">
          <rect x="142" y="214" width="116" height="44" rx="8" fill="currentColor" opacity="0.4" />
          <rect x="142" y="268" width="96" height="4" rx="2" fill="currentColor" />
          <rect x="142" y="277" width="108" height="4" rx="2" fill="currentColor" />
          <rect x="142" y="286" width="70" height="4" rx="2" fill="currentColor" />
        </g>
      </g>
      <path d="M16 202h368" stroke="currentColor" strokeWidth="2" strokeDasharray="7 6" />
      <text x="18" y="194" fontSize="11" fontWeight="700">
        600px
      </text>
      <text x="382" y="194" textAnchor="end" fontSize="11" fontWeight="700">
        the fold
      </text>
      <text x="382" y="220" textAnchor="end" fontSize="9" opacity="0.7">
        most never scroll
      </text>
    </>
  );
}

/** A DM thread at 2am, answered with a link to a page instead of a typed reply. */
function DmArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="56" y="24" width="288" height="270" rx="18" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <circle cx="82" cy="52" r="11" fill="currentColor" opacity="0.18" stroke="currentColor" strokeWidth="1.6" />
        <text x="100" y="50" fontSize="10" fontWeight="700">
          new_client
        </text>
        <text x="100" y="62" fontSize="7.5" opacity="0.6">
          Active now
        </text>
        <path d="M56 76h288" stroke="currentColor" strokeWidth="1.4" opacity="0.3" />
        <rect x="72" y="90" width="150" height="24" rx="12" fill="currentColor" opacity="0.1" />
        <text x="84" y="106" fontSize="9.5">
          hey! how much is it?
        </text>
        <rect x="72" y="120" width="112" height="24" rx="12" fill="currentColor" opacity="0.1" />
        <text x="84" y="136" fontSize="9.5">
          is it still open?
        </text>
        <text x="72" y="156" fontSize="7.5" opacity="0.6">
          2:14 AM
        </text>
      </g>
      <g className={t.artFront}>
        <rect x="168" y="168" width="160" height="24" rx="12" fill="currentColor" />
        <text x="180" y="184" fontSize="9.5" fontWeight="600" className={t.artPaper}>
          Everything’s here, 1 tap:
        </text>
        <rect x="168" y="198" width="160" height="72" rx="12" className={t.artPaper} stroke="currentColor" strokeWidth="2" />
        <rect x="176" y="206" width="44" height="56" rx="7" fill="currentColor" opacity="0.85" />
        <rect x="183" y="215" width="24" height="3" rx="1.5" className={t.artPaper} />
        <rect x="183" y="222" width="30" height="3" rx="1.5" className={t.artPaper} />
        <rect x="183" y="246" width="30" height="8" rx="4" className={t.artPaper} />
        <text x="228" y="222" fontSize="9" fontWeight="700">
          yourname.com
        </text>
        <text x="228" y="236" fontSize="7.5" opacity="0.7">
          Price, proof and
        </text>
        <text x="228" y="247" fontSize="7.5" opacity="0.7">
          a pay button.
        </text>
      </g>
    </>
  );
}

/** A quote with every line priced, and a tag hanging off the corner. */
function QuoteArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="104" y="26" width="192" height="252" rx="14" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <text x="124" y="62" fontSize="17" fontWeight="800" letterSpacing="-0.5">
          One sales page
        </text>
        <path d="M124 78h152" stroke="currentColor" strokeWidth="2" />
        {["Copy", "Design", "Build", "Checkout", "Phone test"].map((label, i) => (
          <g key={label}>
            <text x="124" y={102 + i * 24} fontSize="11" fontWeight="500">
              {label}
            </text>
            <path d={`M262 ${97 + i * 24}l4 4 8-9`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <path d="M124 216h152" stroke="currentColor" strokeWidth="2" />
      </g>
      <g className={t.artFront}>
        <path d="M150 236l24-22h152a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H174l-24-22z" fill="currentColor" />
        <circle cx="172" cy="242" r="5" className={t.artPaper} />
        <text x="190" y="249" fontSize="20" fontWeight="800" letterSpacing="-0.6" className={t.artPaper}>
          $ in writing
        </text>
      </g>
    </>
  );
}

const PICKS = ["Link list", "Storefront", "Creator app", "yourname.com"];

/** Four ways to fill a bio link, with the last one picked. */
function PickArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="112" y="22" width="176" height="256" rx="20" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <rect x="182" y="32" width="36" height="6" rx="3" fill="currentColor" />
        <circle cx="200" cy="62" r="13" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M195 63l3.5 3.5 7-7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {PICKS.slice(0, 3).map((label, i) => (
          <g key={label}>
            <rect x="130" y={90 + i * 40} width="140" height="30" rx="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <text x="200" y={109.5 + i * 40} textAnchor="middle" fontSize="11" fontWeight="500">
              {label}
            </text>
          </g>
        ))}
      </g>
      <g className={t.artFront}>
        <rect x="88" y="212" width="224" height="44" rx="10" fill="currentColor" />
        <text x="108" y="240" fontSize="17" fontWeight="800" letterSpacing="-0.5" className={t.artPaper}>
          {PICKS[3]}
        </text>
        <path
          d="M270 235l8 8 16-18"
          fill="none"
          className={t.artPaperLine}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </>
  );
}

/** A rented market stall next to a shop with its own sign. */
function StallArt() {
  return (
    <>
      <path d="M24 268h352" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <g className={t.artBack}>
        <path d="M54 128v140M162 128v140" stroke="currentColor" strokeWidth="3" />
        <path d="M42 128l14-34h104l14 34z" className={t.artPaper} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        {[0, 2].map((i) => (
          <path key={i} d={`M${68 + i * 26} 128l${6 - i * 3} -34h26l${2 + i * 2.5} 34z`} fill="currentColor" opacity="0.85" />
        ))}
        <rect x="46" y="204" width="124" height="64" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <text x="108" y="242" textAnchor="middle" fontSize="11" fontWeight="700">
          their-app/you
        </text>
        <rect x="64" y="184" width="22" height="20" rx="2" className={t.artPaper} stroke="currentColor" strokeWidth="2" />
        <rect x="97" y="176" width="22" height="28" rx="2" className={t.artPaper} stroke="currentColor" strokeWidth="2" />
        <rect x="130" y="188" width="22" height="16" rx="2" className={t.artPaper} stroke="currentColor" strokeWidth="2" />
      </g>
      <g className={t.artFront}>
        <rect x="206" y="66" width="156" height="202" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <rect x="194" y="50" width="180" height="40" rx="6" fill="currentColor" />
        <text x="284" y="76" textAnchor="middle" fontSize="18" fontWeight="800" letterSpacing="-0.5" className={t.artPaper}>
          yourname.com
        </text>
        <rect x="222" y="112" width="72" height="104" rx="4" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <text x="232" y="136" fontSize="11" fontWeight="800" letterSpacing="-0.3">
          One
        </text>
        <text x="232" y="150" fontSize="11" fontWeight="800" letterSpacing="-0.3">
          program.
        </text>
        <rect x="232" y="162" width="50" height="4" rx="2" fill="currentColor" opacity="0.3" />
        <rect x="232" y="171" width="40" height="4" rx="2" fill="currentColor" opacity="0.3" />
        <rect x="232" y="188" width="50" height="16" rx="8" fill="currentColor" />
        <rect x="308" y="140" width="40" height="126" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="340" cy="208" r="3" fill="currentColor" />
      </g>
    </>
  );
}

const DESIGNERS = ["$995", "$1,500", "$3,850", "$5,000", "$6,500"];

/** A page of names with a price beside each one, and one of them circled. */
function PriceListArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="70" y="22" width="260" height="260" rx="16" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <text x="92" y="60" fontSize="18" fontWeight="800" letterSpacing="-0.5">
          Designer
        </text>
        <text x="308" y="60" textAnchor="end" fontSize="18" fontWeight="800" letterSpacing="-0.5">
          Price
        </text>
        <path d="M92 74h216" stroke="currentColor" strokeWidth="2.4" />
        {DESIGNERS.map((price, i) => (
          <g key={price}>
            <circle cx="104" cy={100 + i * 38} r="9" fill="currentColor" opacity={0.2 + i * 0.12} />
            <rect x="122" y={96 + i * 38} width={[74, 92, 66, 84, 58][i]} height="8" rx="4" fill="currentColor" opacity="0.28" />
            <text x="308" y={105 + i * 38} textAnchor="end" fontSize="15" fontWeight="700">
              {price}
            </text>
          </g>
        ))}
      </g>
      <g className={t.artFront}>
        <path
          d="M240 138c8-14 74-18 82-1 7 16-26 24-52 22-24-2-38-10-28-24 6-8 22-12 38-13"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

const SIZES = [
  { x: 28, w: 88, h: 84, label: "$500" },
  { x: 132, w: 112, h: 142, label: "$3,000" },
  { x: 260, w: 116, h: 214, label: "$15,000" },
];

/** Three browser windows, each bigger and dearer than the last. */
function SizesArt() {
  return (
    <>
      <path d="M14 262h372" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {SIZES.map(({ x, w, h, label }, i) => (
        <g key={label} className={i === 1 ? t.artFront : t.artBack}>
          <rect x={x} y={262 - h} width={w} height={h} rx="10" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
          <path d={`M${x} ${262 - h + 18}h${w}`} stroke="currentColor" strokeWidth="2" />
          {[0, 1, 2].map((d) => (
            <circle key={d} cx={x + 11 + d * 8} cy={262 - h + 9} r="2.4" fill="currentColor" />
          ))}
          <text x={x + w / 2} y={262 - h + 48} textAnchor="middle" fontSize={i === 0 ? 19 : 22} fontWeight="800" letterSpacing="-0.6">
            {label}
          </text>
          {Array.from({ length: [1, 3, 6][i] }).map((_, k) => (
            <rect key={k} x={x + 14} y={262 - h + 62 + k * 22} width={w - 28 - (k % 2) * 18} height="10" rx="5" fill="currentColor" opacity="0.22" />
          ))}
        </g>
      ))}
    </>
  );
}

const TIERS = [
  { x: 34, h: 96, label: "$29" },
  { x: 148, h: 156, label: "$99" },
  { x: 262, h: 224, label: "$299" },
];

/** Three price blocks like steps, with a hand-drawn arrow at the first one. */
function StepsArt() {
  return (
    <>
      <path d="M18 266h364" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <g className={t.artBack}>
        {TIERS.map(({ x, h, label }, i) => (
          <g key={label}>
            <rect x={x} y={266 - h} width="104" height={h} rx="8" className={i === 0 ? undefined : t.artPaper} fill={i === 0 ? "currentColor" : undefined} stroke="currentColor" strokeWidth="3" />
            <text x={x + 52} y={266 - h + 40} textAnchor="middle" fontSize="28" fontWeight="800" letterSpacing="-1" className={i === 0 ? t.artPaper : undefined}>
              {label}
            </text>
            <text x={x + 52} y={266 - h + 58} textAnchor="middle" fontSize="11" fontWeight="500" className={i === 0 ? t.artPaper : undefined}>
              a month
            </text>
          </g>
        ))}
      </g>
      <g className={t.artFront}>
        <text x="86" y="84" textAnchor="middle" fontSize="17" fontWeight="800" letterSpacing="-0.4">
          Start here
        </text>
        <path d="M84 96c-8 20-6 36 0 56" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M74 142l11 13 8-15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

const HOUSE_ROOMS = ["Website", "Emails", "Checkout", "Courses"];

/** One round room full of members, next to a house with four rooms. */
function RoomsArt() {
  return (
    <>
      <g className={t.artFront}>
        <circle cx="104" cy="156" r="78" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
          // Rounded so the server and the browser write the same numbers.
          const at = (r: number, v: number) => Math.round(r * v * 10) / 10;
          return (
            <circle
              key={i}
              cx={104 + at(54, Math.cos(a))}
              cy={156 + at(54, Math.sin(a))}
              r="11"
              fill="currentColor"
              opacity={i === 0 ? 1 : 0.24}
            />
          );
        })}
        <text x="104" y="152" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="-0.4">
          Members
        </text>
        <text x="104" y="169" textAnchor="middle" fontSize="11" fontWeight="500">
          $9 or $99
        </text>
      </g>
      <text x="201" y="162" textAnchor="middle" fontSize="16" fontWeight="800">
        or
      </text>
      <g className={t.artBack}>
        <path d="M216 116l78-66 78 66" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M226 110h136v130H226z" className={t.artPaper} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M294 110v130M226 175h136" stroke="currentColor" strokeWidth="2" />
        {HOUSE_ROOMS.map((label, i) => (
          <text key={label} x={260 + (i % 2) * 68} y={147 + Math.floor(i / 2) * 65} textAnchor="middle" fontSize="12" fontWeight="700">
            {label}
          </text>
        ))}
        <text x="294" y="98" textAnchor="middle" fontSize="13" fontWeight="800">
          From $179
        </text>
      </g>
    </>
  );
}

/** What each platform takes from two $1,500 sales. The numbers match the table in the post. */
const CUTS: [string, number][] = [
  ["Gumroad", 301],
  ["Beacons Free", 270],
  ["Podia Mover", 199],
  ["Payhip Free", 150],
  ["Stan Store", 29],
];

/** A bar for each platform, drawn to scale. */
function CutsArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="34" y="24" width="332" height="254" rx="16" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        <text x="56" y="60" fontSize="17" fontWeight="800" letterSpacing="-0.4">
          You sell two $1,500 programs
        </text>
        <path d="M56 74h288" stroke="currentColor" strokeWidth="2.4" />
      </g>
      <g className={t.artFront}>
        {CUTS.map(([label, fee], i) => (
          <g key={label}>
            <text x="56" y={104 + i * 36} fontSize="12" fontWeight="600">
              {label}
            </text>
            <rect x="146" y={92 + i * 36} width={Math.round((fee / 301) * 148)} height="16" rx="4" fill="currentColor" />
            <text x={154 + Math.round((fee / 301) * 148)} y={105 + i * 36} fontSize="13" fontWeight="800">
              {`$${fee}`}
            </text>
          </g>
        ))}
      </g>
    </>
  );
}

const WEEK: [string, string][] = [
  ["Likes", "2,431"],
  ["Comments", "186"],
  ["Saves", "540"],
  ["Sales", "0"],
];

/** A good week of numbers, ending in a circled zero. */
function LikesArt() {
  return (
    <>
      <g className={t.artBack}>
        <rect x="46" y="28" width="308" height="244" rx="16" className={t.artPaper} stroke="currentColor" strokeWidth="3" />
        {WEEK.map(([label, n], i) => (
          <g key={label}>
            <text x="72" y={80 + i * 54} fontSize="30" fontWeight="800" letterSpacing="-1.2">
              {label}
            </text>
            <text x="322" y={80 + i * 54} textAnchor="end" fontSize="30" fontWeight="800" letterSpacing="-1.2">
              {n}
            </text>
            {i < WEEK.length - 1 && <path d={`M72 ${98 + i * 54}h250`} stroke="currentColor" strokeWidth="1.6" opacity="0.3" />}
          </g>
        ))}
      </g>
      <g className={t.artFront}>
        <path
          d="M318 208c-22-6-44 4-45 24-1 19 18 30 38 27 19-3 30-17 26-33-4-14-20-22-40-18"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

const SCENES: Record<string, ComponentType> = {
  "sales-funnel-for-coaches": LikesArt,
  "kajabi-vs-skool": RoomsArt,
  "stan-store-alternatives": CutsArt,
  "web-designers-for-coaches": PriceListArt,
  "coaching-website-cost": SizesArt,
  "stan-store-pricing": StepsArt,
  "best-link-in-bio-for-coaches": PickArt,
  "stan-store-vs-your-own-website": StallArt,
  "how-much-does-a-sales-page-cost": QuoteArt,
  "linktree-vs-home-base": BioLinkArt,
  "sales-page-first-screen": FirstScreenArt,
  "sell-without-dms": DmArt,
};

export function BlogArt({ slug }: { slug: string }) {
  const Scene = SCENES[slug];
  if (!Scene) return null;
  return (
    <svg className={t.art} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Scene />
    </svg>
  );
}
