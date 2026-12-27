import { FaqList } from "./faq-list";
import { FoxPuzzle } from "./fox-puzzle";
import { BUILD, CONCEPTS, from } from "./home-data";
import css from "./home.module.css";
import { Intro } from "./intro";
import { ConceptCard, Pricing } from "./sections";
import { ReadyCta } from "./studio";
import { ArrowRight, BookCta, fade, rise, slide } from "./ui";
import s from "./site.module.css";

const HEADLINE = ["Websites for people", "who sell what they know."];

function Hero() {
  return (
    <section className={css.hero} data-tone="pink">
      <h1 className={css.heroTitle}>
        {HEADLINE.map((line, i) => (
          <span key={line} className={css.mask}>
            <span {...rise(i * 0.08)}>{line}</span>{" "}
          </span>
        ))}
      </h1>
      <div className={css.pitch}>
        <p {...slide()}>
          For coaches, creators and consultants. I write it, design it and build it, so your site explains what you do and
          takes the booking. <b>{from(BUILD)}.</b>
        </p>
        <div className={css.actions} {...fade(0.3)}>
          <BookCta />
          <a className={s.ctaGhost} href="#pricing">
            See the two plans
            <ArrowRight />
          </a>
        </div>
      </div>
      <FoxPuzzle className={css.fox} />
    </section>
  );
}

const BUILDS_IN = ["Framer", "Webflow", "Astro", "Kajabi", "Skool", "Teachable"];

/** The names repeat so the strip never runs out on a wide screen; only the first set is read aloud. */
function Ticker() {
  return (
    <section className={css.ticker} data-tone="ink" aria-label="What I build in">
      <p>I build in</p>
      <div className={css.tickerWindow}>
        <div className={css.tickerTrack}>
          {[0, 1, 2, 3].map((n) => (
            <ul key={n} aria-hidden={n > 0 || undefined}>
              {BUILDS_IN.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className={css.band} data-tone="sage" aria-labelledby="work-title">
      <div className={css.head}>
        <h2 id="work-title" className={css.title}>
          Two I made up, so you can see how I think.
        </h2>
        <p>These are concepts, not clients. The studio is new, and I’d rather say so than borrow logos.</p>
      </div>
      <div className={css.concepts}>
        {CONCEPTS.map((c) => (
          <ConceptCard key={c.name} c={c} />
        ))}
      </div>
    </section>
  );
}

function OnePerson() {
  return (
    <section className={css.band} data-tone="cream" aria-labelledby="one-title">
      <div className={css.split}>
        <h2 id="one-title" className={css.title}>
          One person, start to finish.
        </h2>
        <p className={css.say}>
          I’m Vinay. I write the words, design the pages and build the site, so nothing gets lost between three people. If
          something isn’t worth paying for, I’ll say so.
        </p>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="faq" className={`${css.band} ${css.joined}`} data-tone="cream" aria-labelledby="faq-title">
      <div className={css.split}>
        <h2 id="faq-title" className={css.title}>
          Fair questions.
        </h2>
        <div>
          <FaqList />
        </div>
      </div>
    </section>
  );
}

/** What it is, what it costs, what it looks like, who does it, what people ask, and the one thing to do next. */
export function HomeMain() {
  return (
    <main>
      <Intro />
      <Hero />
      <Ticker />
      <Pricing />
      <Work />
      <OnePerson />
      <Questions />
      <ReadyCta />
    </main>
  );
}
