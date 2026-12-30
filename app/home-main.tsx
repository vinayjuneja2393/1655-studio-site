import { FaqList } from "./faq-list";
import { FoxPuzzle } from "./fox-puzzle";
import { BUILD, CONCEPTS, from } from "./home-data";
import css from "./home.module.css";
import { Intro } from "./intro";
import { Mark } from "./mark";
import { Scene, type SceneKind } from "./scenes";
import { ConceptCard, Pricing } from "./sections";
import { ClientLinks, ReadyCta } from "./studio";
import { ArrowRight, BookCta, fade, rise, slide } from "./ui";
import s from "./site.module.css";

function Hero() {
  return (
    <section className={css.hero} data-tone="cream">
      <h1 className={css.heroTitle}>
        <span className={css.mask}>
          <span {...rise(0)}>
            Websites for{" "}
            <Mark kind="circle" drawAt={0.7}>
              people
            </Mark>
          </span>{" "}
        </span>
        <span className={css.mask}>
          <span {...rise(0.08)}>
            who{" "}
            <Mark kind="underline" drawAt={1.15}>
              sell
            </Mark>{" "}
            what they <span className={css.hand}>(already)</span> know.
          </span>{" "}
        </span>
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

const MAKES: { kind: SceneKind; name: string; text: string; href: string }[] = [
  { kind: "website", name: "Websites", text: "Up to 5 pages with every word written, and a button that books or takes payment.", href: "/#build" },
  { kind: "sales", name: "Sales and launch pages", text: "One long page for one offer, from the promise to the checkout.", href: "/services/sales-pages" },
  { kind: "emails", name: "Emails and funnels", text: "A freebie, a welcome and a few follow-ups that sell while you’re offline.", href: "/services/emails" },
  { kind: "platforms", name: "Platform setup", text: "Kajabi, Skool or Circle set up so members can pay, join and start.", href: "/services/platforms" },
  { kind: "move", name: "Website migration", text: "Your site in a better home, with your address and your old links still working.", href: "/services/website-migration" },
  { kind: "search", name: "Google and AI search", text: "Clear titles, fast pages and answers AI can quote. Check your site free.", href: "/tools/seo-checker" },
];

/** What you can buy, shown being made. On a phone the six sit in one row you swipe. */
function Makes() {
  return (
    <section id="services" className={css.band} data-tone="cream" aria-labelledby="makes-title">
      <h2 id="makes-title" className={`${css.title} ${css.makesTitle}`}>
        What I can <Mark kind="underline">make</Mark> for you
      </h2>
      <div className={css.makes}>
        {MAKES.map((x) => (
          <article key={x.name} className={css.make}>
            <Scene kind={x.kind} />
            <h3>
              <a href={x.href}>
                {x.name}
                <ArrowRight />
              </a>
            </h3>
            <p>{x.text}</p>
          </article>
        ))}
      </div>
      <p className={css.makesNote}>
        I work with <ClientLinks />. <a href="/services">See all services</a>
      </p>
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
      <Makes />
      <Pricing />
      <Work />
      <OnePerson />
      <Questions />
      <ReadyCta />
    </main>
  );
}
