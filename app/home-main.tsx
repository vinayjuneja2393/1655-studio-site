import type { ReactNode } from "react";
import { BlockButton } from "./block-button";
import { POSTS, postHref } from "./blog-data";
import { ContactForm } from "./contact-form";
import { FaqList } from "./faq-list";
import { CARE, CONCEPTS, SPRINT, WEEKS, WEEKS_NOTE, money } from "./home-data";
import css from "./home.module.css";
import { Intro } from "./intro";
import { BOOK_LABEL, CAL_URL } from "./links";
import { INDUSTRIES } from "./nav-data";
import { PixelEdge, type Tone } from "./pixel-edge";
import px from "./pixel.module.css";
import { ConceptCard, Pricing } from "./sections";
import { PostCover } from "./studio";
import { Tabs, type Tab } from "./tabs";
import { ArrowRight, fade, pad, rise, slide } from "./ui";

const BUILDS_IN = ["Framer", "Webflow", "Astro", "Kajabi", "Skool", "Teachable"];

/** A pixel picture: about 1 KB, flat colours, scaled up on purpose. That's why it skips the image optimiser. */
function Art({ name, w, h, className }: { name: string; w: number; h: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`${px.art} ${className ?? ""}`} src={`/px/${name}.png`} alt="" width={w} height={h} loading="lazy" />;
}

function Head({ id, label, title, children }: { id: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className={css.head}>
      <div>
        <p className={css.label}>{label}</p>
        <h2 id={id} className={css.title}>
          {title}
        </h2>
      </div>
      {children && <div className={css.headNote}>{children}</div>}
    </div>
  );
}

function Band({ id, tone, from, seed = 1, titleId, children }: { id: string; tone: Tone; from?: Tone; seed?: number; titleId: string; children: ReactNode }) {
  return (
    <section id={id} data-tone={tone} aria-labelledby={titleId}>
      {from && <PixelEdge from={from} seed={seed} />}
      <div className={css.band}>{children}</div>
    </section>
  );
}

function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={css.more} href={href}>
      {children}
      <ArrowRight />
    </a>
  );
}

/* ---------- Hero: the words on flat pink, then the fox lying across the horizon ---------- */

function Hero() {
  return (
    <section className={css.hero} data-tone="pink">
      <div className={css.heroText}>
        <h1 className={css.heroTitle}>
          <span className={css.heroTopic}>Websites for coaches, creators and consultants</span>{" "}
          <span className={css.mask}>
            <span {...rise(0)}>You’re good at what you do.</span>
          </span>{" "}
          <span className={`${css.mask} ${css.heroSecond}`}>
            <span {...rise(0.08)}>Let’s get a website that says so.</span>
          </span>
        </h1>
        <div className={css.actions} {...fade(0.4)}>
          <BlockButton href={CAL_URL}>{BOOK_LABEL}</BlockButton>
          <BlockButton href="/#pricing" tone="cream">
            See the plans
          </BlockButton>
        </div>
        <p className={css.heroNote} {...slide()}>
          30 minutes. Before we talk, you get a short video of what’s costing you buyers.
        </p>
      </div>
      <picture>
        <source media="(width < 720px)" srcSet="/px/hero-m.png" width={108} height={116} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`${px.art} ${css.heroArt}`} src="/px/hero.png" alt="" width={288} height={108} fetchPriority="high" />
      </picture>
      <div className={css.tools}>
        <p>I build in</p>
        <ul>
          {BUILDS_IN.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={css.about} data-tone="cream" aria-labelledby="about-title">
      <p id="about-title" className={css.label}>
        Who’s this?
      </p>
      <div>
        <p className={css.statement}>
          1655 Studio is me, Vinay.{" "}
          <span>
            I write, design and build websites for people who sell what they know. You talk to the person doing the work,
            from the first call to launch day. And if something isn’t worth paying for, I’ll say so, even when I’m the one
            selling it.
          </span>
        </p>
        <div className={css.aboutFoot}>
          <p>Based in India, on calls in your time zone.</p>
          <BlockButton href="/about">Read about me</BlockButton>
        </div>
      </div>
    </section>
  );
}

/* ---------- What I do: three lists of work, three cards each ---------- */

type Card = { art: string; name: string; text: string; href?: string; go: string };

const WORK: { id: string; name: string; text: string; cards: Card[] }[] = [
  {
    id: "design",
    name: "Design",
    text: "How it looks, and what it says. One person does both, so they match.",
    cards: [
      { art: "website", name: "Your website", text: "Up to 5 pages, with every word written for you. It explains what you do, then takes the booking.", href: "/#build", go: "See Build" },
      { art: "sprint", name: "Sprint", text: `One page, up fast, for ${money(SPRINT.price)}. You bring the words and photos. I bring everything else.`, href: "/#sprint", go: "See the Sprint" },
      { art: "sales-page", name: "Sales and launch pages", text: "One long page for one offer. It answers the DMs before anyone sends them.", href: "/services/sales-pages", go: "See what’s on it" },
    ],
  },
  {
    id: "development",
    name: "Development",
    text: "The parts nobody sees until they break. Yours won’t be held together with tape.",
    cards: [
      { art: "platforms", name: "Platform setup", text: "Kajabi, Teachable or Skool, set up so people can pay, get in and know where to start.", href: "/services/platforms", go: "See what’s included" },
      { art: "code", name: "App connections", text: "Zapier, your email tool and your calendar, finally on speaking terms.", href: "/#grow", go: "Add it to Grow" },
      { art: "migration", name: "Website migration", text: "Out of Squarespace, Wix or WordPress, without leaving your visitors behind.", go: "Guides coming soon" },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    text: "A website isn’t a poster. This is the work that keeps people finding it.",
    cards: [
      { art: "grow", name: "Grow", text: "Four months together: a bigger site, 15–20 blogs and a call with me every month.", href: "/#grow", go: "See Grow" },
      { art: "emails", name: "Emails and funnels", text: "For everyone who said “I’ll think about it”. The emails remember, so you don’t have to.", href: "/services/emails", go: "See what I set up" },
      { art: "maintenance", name: CARE.name, text: `Up to 15 hours of edits and fixes for ${money(CARE.price)} a month, so your Sunday stays yours.`, href: "/#maintenance", go: "See what’s covered" },
    ],
  },
];

const listLabel = (i: number, name: string, text: string) => (
  <>
    <span className={css.tabName}>
      <span>{pad(i + 1)}</span> {name}
    </span>
    <span className={css.tabText}>{text}</span>
  </>
);

const LIST = { root: css.listTabs, list: css.listTabsList, tab: css.listTab, panel: css.listPanel };

function Services() {
  const tabs: Tab[] = WORK.map((g, i) => ({
    id: g.id,
    label: listLabel(i, g.name, g.text),
    panel: (
      <div className={css.cards}>
        {g.cards.map((c) => (
          <article key={c.name} className={css.card}>
            <Art name={c.art} w={96} h={116} className={css.cardArt} />
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            {c.href ? <More href={c.href}>{c.go}</More> : <span className={css.soon}>{c.go}</span>}
          </article>
        ))}
      </div>
    ),
  }));
  return (
    <Band id="services" tone="yellow" from="cream" seed={7} titleId="services-title">
      <Head id="services-title" label="What I do" title="One person for the words, the design and the build.">
        <p>
          Usually you hire a writer, then a designer, then someone to fix the checkout. Here there’s nobody to blame but me,
          which turns out to be a great way to get things finished.
        </p>
      </Head>
      <Tabs name="What I do" tabs={tabs} classes={LIST} vertical />
    </Band>
  );
}

function Work() {
  return (
    <Band id="work" tone="cream" titleId="work-title">
      <Head id="work-title" label="Work" title="Two I made up, so you can see how I think.">
        <p>
          These are concepts, not clients. The studio is new, and I’d rather tell you that than fill this space with borrowed
          logos.
        </p>
      </Head>
      <div className={css.concepts}>
        {CONCEPTS.map((c) => (
          <ConceptCard key={c.name} c={c} />
        ))}
      </div>
    </Band>
  );
}

function Industries() {
  const tabs: Tab[] = INDUSTRIES.map((x, i) => ({
    id: `for-${x.id}`,
    label: listLabel(i, x.name, x.text),
    panel: (
      <div className={css.industry}>
        <Art name={x.art} w={160} h={100} className={css.industryArt} />
        <div>
          <h3>{x.name}</h3>
          <p>{x.long}</p>
        </div>
        <div>
          <p className={css.needsLabel}>What yours needs</p>
          <ul className={css.needs}>
            {x.needs.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {x.href ? <More href={x.href}>{`Websites for ${x.name.toLowerCase()}`}</More> : null}
        </div>
      </div>
    ),
  }));
  return (
    <Band id="industries" tone="sage" from="cream" seed={23} titleId="industries-title">
      <Head id="industries-title" label="Who it’s for" title="For people who sell what they know.">
        <p>The words change depending on who’s reading. Pick yours and see what I’d do differently.</p>
      </Head>
      <Tabs name="Industries" tabs={tabs} classes={LIST} vertical />
    </Band>
  );
}

const STEP_ART = ["step-call", "step-words", "step-build", "step-test", "step-launch"];

function Process() {
  const tabs: Tab[] = WEEKS.map((w, i) => ({
    id: `step-${i + 1}`,
    label: (
      <>
        <b>{pad(i + 1)}</b> {i === 0 ? "Talk" : w.label}
      </>
    ),
    panel: (
      <>
        <div className={css.stepText}>
          <h3>{w.title}</h3>
          <p>{w.text}</p>
          <p className={css.yourPart}>
            <b>Your part</b> {w.you}
          </p>
        </div>
        <Art name={STEP_ART[i]} w={160} h={120} className={css.stepArt} />
      </>
    ),
  }));
  return (
    <Band id="how-it-works" tone="pink" from="sage" seed={41} titleId="process-title">
      <Head id="process-title" label="How it works" title="You talk. I do the rest.">
        <p>{WEEKS_NOTE}</p>
      </Head>
      <Tabs name="How it works" tabs={tabs} classes={{ root: css.steps, list: css.stepsList, tab: css.step, panel: css.stepPanel }} />
    </Band>
  );
}

function Reading() {
  return (
    <Band id="blog" tone="beige" from="cream" seed={5} titleId="blog-title">
      <div className={css.head}>
        <div>
          <p className={css.label}>Blog</p>
          <h2 id="blog-title" className={css.title}>
            Read this before you pay anyone. Even me.
          </h2>
        </div>
        <div className={css.headAction}>
          <BlockButton href="/blog">All posts</BlockButton>
        </div>
      </div>
      <ul className={css.posts}>
        {POSTS.slice(0, 6).map((post) => (
          <li key={post.slug}>
            <a href={postHref(post.slug)}>
              <PostCover post={post} />
              <h3>{post.title}</h3>
              <span className={css.more}>
                Read it
                <ArrowRight />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Band>
  );
}

const IN_WRITING = [
  "You talk to me, the person doing the work, from the first call to launch.",
  "Your exact price, before you pay anything.",
  "The dates, agreed before we start.",
  "2 rounds of changes, included.",
  "You own the words, the design and the domain.",
  "Support after launch: 15 days with Build, 1 month with Grow.",
];

function Facts() {
  return (
    <Band id="why" tone="ink" from="beige" seed={16} titleId="why-title">
      <div className={css.facts}>
        <Art name="eye" w={160} h={176} className={css.factsArt} />
        <div>
          <p className={css.label}>Why me</p>
          <h2 id="why-title" className={css.title}>
            Things I’ll put in writing.
          </h2>
          <ul>
            {IN_WRITING.map((x) => (
              <li key={x}>
                <ArrowRight />
                {x}
              </li>
            ))}
          </ul>
          <p className={css.factsNo}>
            What I won’t promise: followers, first place on Google or a revenue number. Anyone who does is guessing.
          </p>
        </div>
      </div>
    </Band>
  );
}

function Questions() {
  return (
    <section id="faq" data-tone="ink" aria-labelledby="faq-title">
      <div className={`${css.band} ${css.faq}`}>
        <div>
          <p className={css.label}>Questions</p>
          <h2 id="faq-title" className={css.title}>
            Fair questions.
          </h2>
          <p className={css.faqNote}>Ask these of anyone you’re about to pay.</p>
          <div className={css.rather}>
            <h3>Rather just talk?</h3>
            <p>30 minutes, and no slides. I don’t have any.</p>
            <More href={CAL_URL}>{BOOK_LABEL}</More>
          </div>
        </div>
        <div>
          <FaqList />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={css.contact} data-tone="pink" aria-labelledby="contact-title">
      <Art name="contact" w={288} h={200} className={css.contactArt} />
      <div className={css.contactIn}>
        <h2 id="contact-title" className={css.title}>
          Tell me what you sell.
        </h2>
        <p>I’ll tell you what’s in the way.</p>
        <ContactForm />
      </div>
    </section>
  );
}

/** Delays count from --in-base in site.module.css: just before the curtains clear, or at once when the intro is skipped. */
export function HomeMain() {
  return (
    <main>
      <Intro />
      <Hero />
      <About />
      <Services />
      <Work />
      <Industries />
      <Process />
      <Pricing tone="cream" from="pink" />
      <Reading />
      <Facts />
      <Questions />
      <Contact />
    </main>
  );
}
