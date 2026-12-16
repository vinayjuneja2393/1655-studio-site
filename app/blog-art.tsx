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

const SCENES: Record<string, ComponentType> = {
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
