// The opening: the mark flickers through four colourings, then three curtains lift. It is plain markup and CSS
// (site.module.css), so it starts with the first paint and never waits for the scripts.
import type { CSSProperties } from "react";
import s from "./site.module.css";

const COLS = 6;

/* The wordmark is drawn once; each frame only recolours it. */
const LETTERS = [
  "M723.8 286.6C723.8 318.2 706.8 354.9 634.9 367.3C618.6 370.2 599.4 371.8 576.9 371.8C563.4 371.8 550.6 371.5 538.6 370.7C465.8 366.1 422.1 345.2 422.1 278.1V221.9C422.1 143.6 481.3 128 576.9 128H705.6V187.3H548.6C535.7 187.3 504.9 189.8 504.9 213V219L513.4 217.4C518.9 216.4 529.5 215.3 544.9 214.4C560.3 213.4 578 213.2 598 214.1C618 215 637.3 217.6 656.2 222.2C675.1 226.6 690.9 233.9 703.5 244C717.1 255.5 723.8 269.8 723.8 286.6V286.6Z",
  "M336.1 296.9V128.4H243.1L170.7 151.6V227.1L243.1 203.9V296.8H159V366.4H414.4V296.8H336.1L336.1 296.9Z",
  "M856.8 214.5H832.9L837.8 192.2H1014.9V128.2H759.5L730.5 255.9V276.8C730.5 292.6 733 305.9 737.7 317C756.5 361.9 811.4 372.1 885.3 372.1C932 372.1 968.1 365.2 993.8 351.4C1019.5 337.6 1032.4 318.3 1032.4 293.5C1032.4 220.9 951.7 214.5 856.8 214.5L856.8 214.5ZM836.5 295.6C834.6 297.6 825.9 297.1 824.4 294.8L816.3 282L829.2 285.1C832.6 285.9 838.3 291.8 836.5 295.6L836.5 295.6Z",
  "M1165.8 214.5H1141.9L1146.8 192.2H1323.9V128.3H1068.5L1039.5 255.9V256.5H1165.8C1238.9 256.5 1248.3 268.2 1248.3 283.4C1248.3 296 1232.9 301.6 1198 301.6C1161.7 301.1 1132.1 302.2 1132.5 276.8H1039.5C1039.5 356.2 1102 372.1 1194.3 372.1C1241 372.1 1277.2 365.2 1302.8 351.4C1328.5 337.6 1341.4 318.3 1341.4 293.5C1341.4 220.9 1260.7 214.5 1165.8 214.5H1165.8Z",
]; 
const FOX = [
  "M612.6 352.2C619.5 358.3 626.9 363.3 634.9 367.3C618.6 370.2 599.4 371.8 576.9 371.8C563.4 371.8 550.6 371.5 538.6 370.7C531.4 366.6 522.7 360.4 515.6 351.3C503 335.3 499.7 315.2 505.6 296.7C507.5 290.5 510.5 284.4 514.5 278.8C517.2 274.9 520.3 271.3 523.6 268.1C553.6 238.5 604.4 236.3 636.9 267.4C629.4 267.4 621.8 267 614.6 268.8C611.8 269.6 609 270.6 606.3 272.2C614.9 275.7 621.9 280.3 625.4 286.9C608.2 283.5 587.9 293.2 588.3 311.2C588.3 311.7 588.3 312.2 588.4 312.7C589.5 328.4 601.2 342 612.6 352.2Z",
  "M852.5 296.5C849.2 290.4 850.4 288.2 846.5 281.8C838.9 269.5 829 269.4 823.2 261.5C819 255.8 816.4 245.1 825.1 223.4C818.2 229.2 812 233.1 807.6 235.6C795.3 242.6 790.8 242.2 785.4 248.8C784.1 250.5 783.4 251.7 776.4 261.1C773.5 265.1 772.7 266 771.4 267.3C767.9 270.9 763.6 273.6 758.7 274.3C750.9 275.3 746 270.4 739.8 267.3C737.1 265.8 734.1 264.7 730.5 264.7V276.8C730.5 292.6 733 305.9 737.7 317C743 316.7 747.6 316.6 751.1 316.5C761.2 316.5 766.4 316.5 771.8 318.6C779.2 321.4 777.8 323.9 783.4 325.3C792.3 327.5 796.9 321.3 808.8 322C813.3 322.3 817 323.4 819.4 324.3L840.8 331.1C856 335.9 871.8 329.4 880.1 316.8C863.5 311.1 856.1 303 852.5 296.5V296.5ZM836.5 295.6C834.6 297.6 825.9 297.1 824.4 294.8L816.3 282L829.2 285.1C832.6 285.9 838.3 291.8 836.5 295.6L836.5 295.6Z",
];
const NOSE = "M836.5 295.6C834.6 297.6 825.9 297.1 824.4 294.8L816.3 282L829.2 285.1C832.6 285.9 838.3 291.8 836.5 295.6L836.5 295.6Z";

/* Left and right edge of each letter, then the nose: the pink runs across each one separately. */
const SPANS = [[422, 723.8], [159, 414.4], [730.5, 1032.4], [1039.5, 1341.4], [816.3, 836.9]];
const FOX_SPANS = [[502.8, 636.9], [730.5, 880.1]];

const Gradient = ({ id, span: [x1, x2] }: { id: string; span: number[] }) => (
  <linearGradient id={id} x1={x1} y1="250" x2={x2} y2="250" gradientUnits="userSpaceOnUse">
    <stop stopColor="#FF1D67" />
    <stop offset="1" stopColor="#FF9373" />
  </linearGradient>
);

const pinkLetter = (i: number) => `url(#in-g${i})`;
const pinkFox = (i: number) => `url(#in-f${i})`;
const all = (color: string) => () => color;

const FRAMES = [
  { letter: pinkLetter, fox: all("#fff") },
  { letter: all("#fff"), fox: pinkFox },
  { letter: all("#fff"), fox: all("#000") },
  { letter: pinkLetter, fox: all("#000") },
];

function Frame({ letter, fox, className, style }: (typeof FRAMES)[number] & { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 1500 500">
      {LETTERS.map((_, i) => (
        <use key={i} href={`#in-l${i}`} fill={letter(i)} />
      ))}
      {FOX.map((_, i) => (
        <use key={i} href={`#in-x${i}`} fill={fox(i)} />
      ))}
      <use href="#in-nose" fill={letter(4)} />
    </svg>
  );
}

export function Intro() {
  const last = FRAMES[3];
  return (
    <div className={s.intro} aria-hidden="true">
      {Array.from({ length: COLS }, (_, i) => (
        <div key={i} className={s.introCol} style={{ "--i": i } as CSSProperties}>
          <div className={s.introYellow} />
          <div className={s.introPink} />
          <div className={s.introBlack} />
        </div>
      ))}
      <div className={s.introMark}>
        <div className={s.loader}>
          <div className={s.mark}>
            <svg className={s.markDefs}>
              <defs>
                {LETTERS.map((d, i) => (
                  <path key={i} id={`in-l${i}`} d={d} />
                ))}
                {FOX.map((d, i) => (
                  <path key={i} id={`in-x${i}`} d={d} />
                ))}
                <path id="in-nose" d={NOSE} />
                {SPANS.map((span, i) => (
                  <Gradient key={i} id={`in-g${i}`} span={span} />
                ))}
                {FOX_SPANS.map((span, i) => (
                  <Gradient key={i} id={`in-f${i}`} span={span} />
                ))}
              </defs>
            </svg>
            {FRAMES.map((frame, i) => (
              <Frame key={i} {...frame} className={s.markFrame} style={{ "--i": i } as CSSProperties} />
            ))}
            <div className={s.markGlitch}>
              {/* Ghosts are the whole shape in one brand colour, so the split shows true pink and yellow. */}
              <Frame letter={all("var(--pink)")} fox={all("var(--pink)")} className={s.markGhostA} />
              <Frame letter={all("var(--yellow)")} fox={all("var(--yellow)")} className={s.markGhostB} />
              <Frame {...last} className={s.markSlice} />
            </div>
          </div>
          <div className={s.builtFor}>
            <span className={s.builtLabel}>Built for</span>
            <span className={s.builtWord}>Creators · Coaches · Consultants</span>
          </div>
        </div>
      </div>
    </div>
  );
}
