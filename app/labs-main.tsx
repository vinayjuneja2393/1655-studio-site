import type { ReactNode } from "react";
import { LABS } from "./links";
import { RowLink, type Row } from "./rows";
import s from "./site.module.css";
import { ArrowRight, PageHero, Roll } from "./ui";

/* The detail matches the logo the visitor sees once the tool opens. */
const LAB_ROWS: Row[] = LABS.map((lab) => ({
  label: lab.name,
  detail: `1655/Lab-${lab.num}`,
  href: `/labs/${lab.slug}`,
  newTab: true,
}));

type LabGuide = { lede: ReactNode; steps: ReactNode[]; useFor: string };

/* What each tool is for and how it works, in three steps. Facts come from the tools themselves. */
const LAB_GUIDES: Record<string, LabGuide> = {
  shadra: {
    lede: (
      <>
        Turns a still image into <strong>moving artwork</strong> you can post or put on your site.
      </>
    ),
    steps: [
      <>
        <strong>Add your image</strong>, or start from one of 10 ready-made scenes.
      </>,
      <>
        <strong>Stack effects</strong> such as glass, halftone, dither, bloom and film grain, from more than 80 layers. Drag
        the handles on the canvas to place each one.
      </>,
      <>
        <strong>Export</strong> a PNG, an MP4 up to 1080p, or an interactive HTML page you can embed.
      </>,
    ],
    useFor: "Hero images, launch posts and course covers.",
  },
  strands: {
    lede: (
      <>
        Draws your <strong>name or logo</strong> in thousands of moving lines.
      </>
    ),
    steps: [
      <>
        <strong>Type a word</strong> in one of four typefaces, or upload your logo.
      </>,
      <>
        <strong>Pick a preset</strong>, then shuffle the colours and shape. Drag to turn it in 3D, and your cursor bends the
        lines.
      </>,
      <>
        <strong>Export</strong> a photo (PNG, JPG or WebP) or a video (MP4, WebM or GIF) at up to 60 fps.
      </>,
    ],
    useFor: "Reel intros, profile banners and title cards.",
  },
  reelsmith: {
    lede: (
      <>
        Edits a <strong>talking-head reel</strong> in your browser, captions included.
      </>
    ),
    steps: [
      <>
        <strong>Add your vertical video.</strong> It transcribes your voice in the browser, so every caption lands on the
        word you say.
      </>,
      <>
        <strong>Style it</strong> with dozens of caption looks (some sit behind you), effects, stickers, colour grades,
        transitions and Studio Sound to clean up your voice.
      </>,
      <>
        <strong>Render</strong> a 1080×1920 MP4 and download the captions as SRT or VTT. Stories mode builds Instagram Story
        sets the same way.
      </>,
    ],
    useFor: "Reels, Shorts and Story sets.",
  },
  moviq: {
    lede: (
      <>
        Turns your screenshots into a <strong>motion showcase</strong> that loops.
      </>
    ),
    steps: [
      <>
        <strong>Pick a template</strong> from 100: showreels, phone and browser mockups, 3D rings, carousels and more.
      </>,
      <>
        <strong>Drop in 3 to 16 images</strong> or clips, then set the frame (9:16 to 16:9), loop length, background, text
        and your logo.
      </>,
      <>
        <strong>Export</strong> an MP4 or WebM from 720p up to 4K at 30 or 60 fps, or save one frame as a PNG or JPEG.
      </>,
    ],
    useFor: "Portfolio reels, product launches and case study covers.",
  },
  diora: {
    lede: (
      <>
        Puts your screens on <strong>real 3D devices</strong>, as a still or a moving shot.
      </>
    ),
    steps: [
      <>
        <strong>Pick a device</strong> such as iPhone 17 or 18 Pro, Galaxy S26 Ultra, Pixel 10 Pro, iPad, MacBook, Watch
        Ultra or a browser window, then drop in a screenshot or a video.
      </>,
      <>
        <strong>Set the shot:</strong> turn the device, frame the camera, pick the light and a background, or start from one
        of 12 templates. Camera moves and a keyframe timeline animate it.
      </>,
      <>
        <strong>Export</strong> a PNG, JPG or WebP up to 5K, with a transparent background if you want one, or a WebM video up
        to 4K at 24, 30 or 60 fps.
      </>,
    ],
    useFor: "App launches, case study covers and portfolio shots.",
  },
  stipple: {
    lede: (
      <>
        Puts <strong>real-time effects</strong> on a photo or a video.
      </>
    ),
    steps: [
      <>
        <strong>Add a photo or video</strong>, or start from one of 10 sample photos or a generated background.
      </>,
      <>
        <strong>Stack up to five effects</strong> from 204, such as dither, halftone, ASCII, glitch, blur and light. Turn
        on Breathe, Pulse or Flow to animate them, or wire them together in the graph view.
      </>,
      <>
        <strong>Export</strong> a PNG, JPG or WebP up to 4K, or an MP4 or WebM video up to 60 fps that loops cleanly.
      </>,
    ],
    useFor: "Post graphics, reel covers and textured hero images.",
  },
  foilpop: {
    lede: (
      <>
        Designs a <strong>3D foil card pack</strong> you tear open, with cards that burst out.
      </>
    ),
    steps: [
      <>
        <strong>Design the pack:</strong> its name, labels, mascot and colours, and 1 to 8 cards, each with its own name,
        type, character and rarity.
      </>,
      <>
        <strong>Tear it open</strong> by dragging across the top. A rainbow pours out, the cards burst up and settle into a
        row, and the foil shifts as you move over them.
      </>,
      <>
        <strong>Export</strong> a PNG or JPG up to 4K, with a transparent background if you want one, or an MP4 or WebM of the
        whole reveal at 30 or 60 fps, in landscape, Reels, square or 4:5.
      </>,
    ],
    useFor: "Launch teasers, giveaway reveals and product drop posts.",
  },
};

/* Booking isn't a row here: it's the button under the list, so the menu offers it once. */
const LABS_HEADLINE = [
  { text: "AI", pink: false },
  { text: "Labs.", pink: true },
];

function LabsList({ title }: { title: string }) {
  return (
    <section id="labs" className={s.list} aria-labelledby="labs-title">
      <h2 id="labs-title" className={s.listTitle}>
        {title}
      </h2>
      <div className={s.rows}>
        {LABS.map((lab, i) => {
          const guide = LAB_GUIDES[lab.slug];
          return (
            <div key={lab.slug}>
              <RowLink row={LAB_ROWS[i]} />
              {guide && (
                <div className={s.labGuide}>
                  <div className={s.labIntro}>
                    <p className={s.labLede}>{guide.lede}</p>
                    <p className={s.labFor}>
                      <b>Use it for:</b> {guide.useFor}
                    </p>
                    <a className={s.ctaGhost} href={`/labs/${lab.slug}`} target="_blank" rel="noopener noreferrer">
                      <Roll>{`Open ${lab.name}`}</Roll>
                      <ArrowRight />
                    </a>
                  </div>
                  <div>
                    <p className={s.labStepsTitle}>How it works</p>
                    <ol className={s.labSteps} role="list">
                      {guide.steps.map((step, n) => (
                        <li key={n}>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function LabsMain() {
  return (
    <main>
      <PageHero
        lines={LABS_HEADLINE}
        lede="Free tools from the studio. Each one runs in your browser, with no sign-up and nothing to install, and opens in its own tab."
      />
      <LabsList title="Tools" />
    </main>
  );
}
