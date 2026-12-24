import type { ReactNode } from "react";
import { PHONE_TEST } from "./scan/phone";
import { PLATFORMS, PRICES_CHECKED, TABLE_HEAD } from "./picker-data";
import { PlatformPicker } from "./platform-picker";
import { SiteScan } from "./site-scan";
import s from "./site.module.css";
import { ReadyCta } from "./studio";
import t from "./studio.module.css";
import { ALL_TOOLS, ANALYZER, PICKER, SEO_CHECKER, TOOLS_PAGE, type Tool } from "./tools-data";
import k from "./tools.module.css";
import { Arrow, ArrowRight, PageHero, Roll } from "./ui";

const heroLines = (lines: string[]) => lines.map((text, i, all) => ({ text, pink: i === all.length - 1 }));

/** The other free tools, at the end of each one. */
function MoreTools({ skip }: { skip?: string }) {
  return (
    <section className={s.list} aria-labelledby="more-title">
      <h2 id="more-title" className={s.listTitle}>
        {skip ? "More free tools" : "Pick one"}
      </h2>
      <ToolRows skip={skip} />
    </section>
  );
}

const ToolRows = ({ skip }: { skip?: string }) => (
  <ul className={k.toolRows}>
    {ALL_TOOLS.filter((x) => x.path !== skip).map((x) => (
      <li key={x.path}>
        <a className={k.toolRow} href={x.path}>
          <span className={k.toolName}>{x.name}</span>
          <span className={k.toolShort}>{x.short}</span>
          <ArrowRight />
        </a>
      </li>
    ))}
  </ul>
);

export function ToolsMain() {
  return (
    <main>
      <PageHero topic={TOOLS_PAGE.topic} lines={heroLines(TOOLS_PAGE.headline)} lede={TOOLS_PAGE.lede} />
      <MoreTools />
      <ReadyCta />
    </main>
  );
}

export function PickerMain() {
  return (
    <main>
      <PageHero topic={PICKER.name} lines={heroLines(PICKER.headline)} lede={PICKER.lede}>
        <a className={s.cta} href="#questions">
          <Roll>Start</Roll>
          <span className={`${s.ctaIcon} ${s.ctaIconDown}`}>
            <Arrow />
          </span>
        </a>
      </PageHero>
      <PlatformPicker />
      <section className={s.list} aria-labelledby="compare-title">
        <p className={s.listTitle}>All four, side by side</p>
        <h2 id="compare-title" className={t.bigTitle}>
          What do they cost?
        </h2>
        <table className={t.priceTable}>
          <thead>
            <tr>
              {TABLE_HEAD.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PLATFORMS.map((p) => (
              <tr key={p.id}>
                <th scope="row">{p.name}</th>
                <td data-label={TABLE_HEAD[1]}>{p.price}</td>
                <td data-label={TABLE_HEAD[2]}>{p.editing}</td>
                <td data-label={TABLE_HEAD[3]}>{p.catch}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.sectionNote}>
          Prices are in US dollars, checked on {PRICES_CHECKED} on each platform’s own page:{" "}
          {PLATFORMS.map((p, i) => (
            <span key={p.id}>
              {i > 0 && (i === PLATFORMS.length - 1 ? " and " : ", ")}
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
            </span>
          ))}
          . Your domain name is usually extra. Selling physical products? Look at Shopify instead of these four.
        </p>
      </section>
      <MoreTools skip={PICKER.path} />
    </main>
  );
}

function CheckerPage({ tool, children, looks, title }: { tool: Tool; children: ReactNode; title: string; looks: { title: string; text: string }[] }) {
  return (
    <main className={k.checker}>
      <PageHero topic={tool.name} lines={heroLines(tool.headline)} lede={tool.lede} />
      <div className={k.scan}>{children}</div>
      <section className={s.list} aria-labelledby="looks-title">
        <h2 id="looks-title" className={t.bigTitle}>
          {title}
        </h2>
        <div className={k.looks}>
          {looks.map((x) => (
            <div key={x.title}>
              <h3 className={k.lookTitle}>{x.title}</h3>
              <p className={k.lookText}>{x.text}</p>
            </div>
          ))}
        </div>
      </section>
      <MoreTools skip={tool.path} />
    </main>
  );
}

export function AnalyzerMain() {
  return (
    <CheckerPage
      tool={ANALYZER}
      title="What does it check?"
      looks={[
        { title: "The first screen", text: "Your main headline, your first button and whether your links say where they go." },
        { title: "The reasons to buy", text: "A price or a link to one, proof from other people and a way to reach you." },
        { title: "Whether everyone can use it", text: "Image descriptions, form labels, named buttons, headings in order and the page language." },
        {
          title: "Phones and speed",
          text: PHONE_TEST
            ? "Google opens your page on a simulated phone and scores its speed, text contrast and button size. I add the phone setup and what holds the page up."
            : "The phone setup, zooming, how fast your site answers, and scripts or images that slow it down.",
        },
      ]}
    >
      <SiteScan
        kind="site"
        name="Website check"
        button="Check my site"
        phoneTest={PHONE_TEST}
        limits={
          PHONE_TEST
            ? "Most of these checks read your page’s code. The phone results come from Google’s PageSpeed test, and its score can move a few points each time you run it. None of this can tell if your design looks good or your words are any good."
            : "This reads your page’s code. It can’t see your photos, colours or layout, and it can’t tell if your words are any good. For speed on a real phone, use Google’s own test."
        }
      />
    </CheckerPage>
  );
}

export function SeoMain() {
  return (
    <CheckerPage
      tool={SEO_CHECKER}
      title="What does it check?"
      looks={[
        { title: "Whether they can open it", text: "Your robots.txt rules for Google, Bing, ChatGPT, Claude and Perplexity, hidden-page settings, your sitemap and how much text loads without scripts." },
        { title: "Whether they know what it’s about", text: "The title, description, main heading, main address and share image." },
        { title: "Whether there’s something to quote", text: "Structured data that says who you are, headings that ask real questions, and clear facts like prices and lengths." },
        { title: "What AEO means", text: "Answer engine optimization: helping tools like ChatGPT read your page, understand it and name you in an answer. Most of it is plain good SEO." },
      ]}
    >
      <SiteScan
        kind="seo"
        name="SEO and AEO check"
        button="Check my page"
        limits="This tells you if your page can be read and understood. It can’t tell you where you rank, and passing every check doesn’t promise a spot in Google or in an AI answer. Some hosts also block AI crawlers in ways that don’t show up here."
      />
    </CheckerPage>
  );
}
