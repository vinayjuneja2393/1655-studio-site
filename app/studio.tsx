"use client";

import Image from "next/image";
import { ThinkingOrb } from "thinking-orbs";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { POSTS, formatDate, postHref, readMinutes, type Block, type Post } from "./blog-data";
import { openChat, useInvertedTheme } from "./chat";
import { PLANS, WEEKS, WEEKS_NOTE, money } from "./home-data";
import { INSTAGRAM_URL, X_URL } from "./links";
import { AuditCta, BookCta, Services, SketchArrow, pad } from "./sections";
import { SERVICES, serviceHref, type Service } from "./services-data";
import s from "./site.module.css";
import { BlogArt } from "./blog-art";
import { Mark } from "./mark";
import t from "./studio.module.css";
import { Arrow, ArrowRight, InstagramIcon, PageHero, XIcon, type Surface } from "./ui";

/* ---------- Header nav: Services opens a menu of the four services; hover on a mouse, tap or Enter anywhere.
   The menu stays in the HTML while closed (hidden and inert), so crawlers and screen readers see real links. ---------- */

export function HeaderNav() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const hovering = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const enter = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = true;
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = false;
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <nav className={t.nav} aria-label="Main">
      <div
        ref={wrap}
        className={t.navItem}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onBlur={(e) => {
          if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
        }}
      >
        <button
          ref={button}
          type="button"
          className={t.navLink}
          aria-expanded={open}
          aria-controls="services-menu"
          // A mouse has already opened it on hover, so a click there keeps it open instead of toggling it shut.
          // Keyboard (detail 0) and touch still toggle.
          onClick={(e) => setOpen((o) => (e.detail > 0 && hovering.current ? true : !o))}
        >
          Services
          <svg className={t.chev} viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <div id="services-menu" className={t.dropdown} data-open={open} inert={!open}>
          {SERVICES.map((sv, i) => (
            <a key={sv.slug} className={t.dropItem} href={serviceHref(sv.slug)}>
              <span className={t.dropNum}>{pad(i + 1)}</span>
              <span>
                <span className={t.dropName}>{sv.name}</span>
                <span className={t.dropShort}>{sv.short}</span>
              </span>
            </a>
          ))}
          <a className={t.dropAll} href="/services">
            All services
            <ArrowRight />
          </a>
        </div>
      </div>
      <a className={t.navLink} href="/#work">
        Work
      </a>
      <a className={t.navLink} href="/#pricing">
        Pricing
      </a>
      <a className={t.navLink} href="/#how-it-works">
        Process
      </a>
      <a className={t.navLink} href="/blog">
        Blog
      </a>
      <a className={t.navLink} href="/labs">
        AI Labs
      </a>
      <a className={t.navLink} href="/check">
        Free audit
      </a>
    </nav>
  );
}

/* ---------- Meet Vinay ---------- */

const BELIEFS = [
  "A price on the page beats “DM me for price”.",
  "Proof beats adjectives.",
  "One clear button beats five.",
  "You should be able to edit your own site.",
];

/** Opens the chat. Outlined next to a pink Book button; solid where it's the section's main action. */
export function AskButton({ label = "Ask 1655", solid }: { label?: string; solid?: boolean }) {
  const inverted = useInvertedTheme();
  return (
    <button type="button" className={t.askBtn} data-solid={solid || undefined} onClick={openChat}>
      <ThinkingOrb state="composing" size={20} theme={solid ? inverted : "auto"} aria-hidden="true" />
      <span className={t.askLabel}>{label}</span>
      <ArrowRight />
    </button>
  );
}

export function MeetVinay({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="about" className={s.list} data-surface={surface} aria-labelledby="about-title">
      <p className={s.listTitle}>Meet the studio</p>
      <div className={t.meet}>
        <figure className={t.meetPhoto}>
          <Image
            src="/vinay.jpg"
            alt="Vinay Juneja, founder of 1655 Studio"
            width={880}
            height={1100}
            sizes="(max-width: 800px) 90vw, 36vw"
            className={t.meetImg}
          />
          <figcaption className={t.meetCaption}>Vinay Juneja · Founder</figcaption>
        </figure>
        <div className={t.meetBody}>
          <h2 id="about-title" className={t.bigTitle}>
            Hey, I’m <Mark kind="circle">Vinay.</Mark>
          </h2>
          <p className={t.meetLead}>
            I take one build at a time. I start with the questions people ask in your DMs before they buy. Those
            questions tell me what your page needs to answer.
          </p>
          <p className={t.meetText}>
            I work from India with clients mostly in the US, through async updates and calls booked in your time zone. When a
            project needs an extra pair of hands, I bring in people I trust, and you’ll know who they are. Between projects I
            build small tools in the <a href="/labs">Labs</a>.
          </p>
          <div>
            <p className={s.listTitle}>Things I believe</p>
            <ul className={t.beliefs}>
              {BELIEFS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className={t.meetActions}>
            <a
              className={t.social}
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinay on X"
              title="Vinay on X"
            >
              <XIcon />
            </a>
            <a
              className={t.social}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinay on Instagram"
              title="Vinay on Instagram"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Blog ---------- */

function PostCover({ post, large }: { post: Post; large?: boolean }) {
  return (
    <div className={`${t.postCover} ${large ? t.postCoverLarge : ""}`} data-tone={post.tone} aria-hidden="true">
      <BlogArt slug={post.slug} />
    </div>
  );
}

export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className={t.postGrid}>
      {posts.map((post) => (
        <article key={post.slug}>
          <a className={t.postLink} href={postHref(post.slug)}>
            <PostCover post={post} />
            <p className={t.postMeta}>
              {formatDate(post.date)} · {readMinutes(post)} min read
            </p>
            <h3 className={t.postTitle}>{post.title}</h3>
            <p className={t.postDesc}>{post.description}</p>
          </a>
        </article>
      ))}
    </div>
  );
}

export function BlogPreview({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="blog" className={s.list} data-surface={surface} aria-labelledby="blog-title">
      <p className={s.listTitle}>From the blog</p>
      <div className={t.sectionHead}>
        <h2 id="blog-title" className={t.bigTitle}>
          Notes on selling <Mark kind="underline">without DMs.</Mark>
        </h2>
        <a className={t.headLink} href="/blog">
          All posts
          <ArrowRight />
        </a>
      </div>
      <PostGrid posts={POSTS} />
    </section>
  );
}

/* ---------- Closing CTA: a yes for people ready to talk, a free first step for everyone else ---------- */

export function ReadyCta({ surface }: { surface?: Surface } = {}) {
  return (
    <section className={t.ready} data-surface={surface} aria-labelledby="ready-title">
      {surface === "invert" && <Image className={t.callFox} alt="The 1655 fox taking a call at a retro computer" width={1448} height={1086} src="/fox-call.webp" unoptimized/>}
      <h2 id="ready-title" className={t.readyTitle}>
        Show me <Mark kind="circle">your offer.</Mark>
      </h2>
      <p className={t.readyText}>
        Bring the link you send buyers today. Within 24 hours of booking, I’ll send a video showing one thing I’d change and why.
      </p>
      <div className={t.readyActions}>
        <BookCta label="Book my free call" />
        <AuditCta label="Audit my bio link" />
      </div>
    </section>
  );
}

/* ---------- Service visuals: code-built diagrams, one per service ---------- */

function Callout({ n, label }: { n: number; label: string }) {
  return (
    <span className={t.callout}>
      <span className={t.calloutDot}>{n}</span>
      {label}
    </span>
  );
}

function PhoneVisual() {
  return (
    <div className={t.vRow} role="img" aria-label="A list of nine links turns into one page with the offer, price, proof and one button">
      <div className={t.vCol}>
        <p className={t.vTag}>Before</p>
        <div className={t.linkList}>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <SketchArrow className={t.vArrow} />
      <div className={t.vCol}>
        <p className={t.vTag}>After</p>
        <div className={t.phone}>
          <span className={t.phoneAvatar} />
          <span className={t.phoneHead}>Get strong in 12 weeks.</span>
          <span className={t.phoneLine} />
          <span className={t.phonePrice}>From $1,200</span>
          <span className={t.phoneProof}>
            <i />
            <i />
            <i />
          </span>
          <span className={t.phoneBtn}>Book a call</span>
        </div>
      </div>
      <div className={t.callouts}>
        <Callout n={1} label="Who it’s for" />
        <Callout n={2} label="The offer, named" />
        <Callout n={3} label="The price" />
        <Callout n={4} label="Proof" />
        <Callout n={5} label="One button" />
      </div>
    </div>
  );
}

const SALES_SECTIONS = ["The problem", "Your method", "What’s inside", "Proof", "Price", "FAQ"];

function SalesVisual() {
  return (
    <div className={t.vRow} role="img" aria-label="A sales page in six sections leads to a checkout, then a paid order">
      <div className={t.salesPage}>
        {SALES_SECTIONS.map((label, i) => (
          <span key={label} className={t.salesBlock}>
            <span className={t.calloutDot}>{i + 1}</span>
            {label}
          </span>
        ))}
      </div>
      <SketchArrow className={t.vArrow} />
      <div className={t.checkout}>
        <span className={t.checkoutTitle}>Checkout</span>
        <span className={t.checkoutLine}>
          <span>Your program</span>
          <span>$1,200</span>
        </span>
        <span className={t.checkoutLine}>
          <span>or 3 payments</span>
          <span>$400</span>
        </span>
        <span className={t.phoneBtn}>Pay</span>
      </div>
      <SketchArrow className={t.vArrow} />
      <span className={t.bigCircle}>Paid</span>
    </div>
  );
}

const EMAIL_STEPS = [
  { day: "Day 0", label: "Welcome" },
  { day: "Day 4", label: "The offer" },
  { day: "Day 7", label: "Last call" },
];

function EmailsVisual() {
  return (
    <div className={t.vRow} role="img" aria-label="Someone downloads a freebie, then gets three emails over a week, then buys">
      <span className={t.bigCircle}>Freebie</span>
      <SketchArrow className={t.vArrow} />
      <div className={t.emailTrack}>
        {EMAIL_STEPS.map((e) => (
          <span key={e.day} className={t.envelope}>
            <span className={t.envelopeDay}>{e.day}</span>
            {e.label}
          </span>
        ))}
      </div>
      <SketchArrow className={t.vArrow} />
      <span className={t.bigCircle}>Bought</span>
    </div>
  );
}

const HUB_NODES = ["Your page", "Checkout", "Emails", "Members"];

function HubVisual() {
  return (
    <div className={t.hub} role="img" aria-label="Your course or community in the middle, connected to your page, checkout, emails and members">
      <span className={t.hubCore}>
        Your course
        <br />
        or community
      </span>
      {HUB_NODES.map((label, i) => (
        <span key={label} className={t.hubNode} data-pos={i}>
          {label}
        </span>
      ))}
      <svg className={t.hubLines} viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M200 130L70 50M200 130L330 50M200 130L70 210M200 130L330 210" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
      </svg>
    </div>
  );
}

function ServiceVisual({ kind }: { kind: Service["visual"] }) {
  if (kind === "phone") return <PhoneVisual />;
  if (kind === "salespage") return <SalesVisual />;
  if (kind === "emails") return <EmailsVisual />;
  return <HubVisual />;
}

/* ---------- Services pages ---------- */

function WeeksLine() {
  return (
    <>
      <ol className={t.weekLine}>
        {WEEKS.map((w, i) => (
          <li key={w.label}>
            <span className={t.weekCircle}>{i === 0 ? "0" : i === WEEKS.length - 1 ? "Go" : i}</span>
            <p className={t.weekLabel}>{w.label}</p>
            <p className={t.miniTitle}>{w.title}</p>
            {i < WEEKS.length - 1 && <SketchArrow className={t.weekLineArrow} />}
          </li>
        ))}
      </ol>
      <p className={s.sectionNote}>{WEEKS_NOTE}</p>
    </>
  );
}

export function ServicesIndex() {
  return (
    <main>
      <PageHero
        lines={[{ text: "Pick one." }, { text: "Or all four.", pink: true }]}
        lede="Four things I build for creators, coaches and consultants who already sell a named offer. Take one on its own, or put them together into one path from your post to paid."
      >
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>
      <Services title="All services" />
      <section className={s.list} aria-labelledby="weeks-title">
        <p className={s.listTitle}>How it runs</p>
        <h2 id="weeks-title" className={t.bigTitle}>
          Week by week.
        </h2>
        <WeeksLine />
      </section>
      <ReadyCta />
    </main>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const index = SERVICES.findIndex((sv) => sv.slug === slug);
  const sv = SERVICES[index];
  const others = SERVICES.filter((o) => o.slug !== slug);
  const plan = PLANS[slug === "emails" || slug === "platforms" ? 1 : 0];

  return (
    <main>
      <PageHero lines={sv.headline.map((text, k, all) => ({ text, pink: k === all.length - 1 }))} lede={sv.lede}>
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>

      <section className={t.stageWrap} aria-labelledby="result-title">
        <div className={t.stage} data-kind={sv.visual}>
          <ServiceVisual kind={sv.visual} />
        </div>
        <div className={t.result}>
          <span className={t.resultMark} aria-hidden="true">
            <ArrowRight />
          </span>
          <p>
            <span id="result-title" className={t.resultLabel}>
              The result
            </span>
            {sv.result}
          </p>
        </div>
      </section>

      <section className={s.list} aria-labelledby="pain-title">
        <p className={s.listTitle}>
          {pad(index + 1)} · {sv.name}
        </p>
        <h2 id="pain-title" className={t.bigTitle}>
          Sound familiar?
        </h2>
        <ul className={t.pains}>
          {sv.pain.map((x) => (
            <li key={x} className={t.pain}>
              {x}
            </li>
          ))}
        </ul>
      </section>

      <section className={s.list} aria-labelledby="includes-title">
        <p className={s.listTitle}>What you get</p>
        <h2 id="includes-title" className={t.bigTitle}>
          Here’s what I do.
        </h2>
        <ol className={t.incGrid}>
          {sv.includes.map((x, k) => (
            <li key={x.title} className={t.inc}>
              <span className={t.incCircle}>{pad(k + 1)}</span>
              <h3 className={t.incTitle}>{x.title}</h3>
              <p className={t.incText}>{x.text}</p>
            </li>
          ))}
        </ol>
        <p className={t.worksWith}>
          <span>Works with</span>
          {sv.platforms.join("  ·  ")}
        </p>
      </section>

      <section className={s.list} aria-labelledby="fit-title">
        <p className={s.listTitle}>Fit</p>
        <h2 id="fit-title" className={t.bigTitle}>
          Is this for you?
        </h2>
        <div className={t.fit}>
          <div className={t.fitCol} data-yes="">
            <p className={t.fitHead}>Yes, if</p>
            <ul className={t.fitList}>
              {sv.goodFit.map((x) => (
                <li key={x}>
                  <span className={t.fitIcon} aria-hidden="true">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className={t.fitCol}>
            <p className={t.fitHead}>Probably not, if</p>
            <ul className={t.fitList}>
              {sv.notFit.map((x) => (
                <li key={x}>
                  <span className={t.fitIcon} aria-hidden="true">
                    ✕
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={s.list} aria-labelledby="weeks-title">
        <p className={s.listTitle}>How it runs</p>
        <h2 id="weeks-title" className={t.bigTitle}>
          Week by week.
        </h2>
        <WeeksLine />
        <p className={s.sectionNote}>
          {plan.name} starts at {money(plan.price)}. We agree on the exact scope before you pay. <a href="/#pricing">See pricing</a>
        </p>
      </section>

      <section className={s.list} aria-labelledby="more-title">
        <h2 id="more-title" className={s.listTitle}>
          Other services
        </h2>
        <div className={t.others}>
          {others.map((o) => (
            <a key={o.slug} className={t.other} href={serviceHref(o.slug)}>
              <span className={t.otherName}>{o.name}</span>
              <span className={t.otherShort}>{o.short}</span>
              <span className={t.otherGo} aria-hidden="true">
                <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>

      <ReadyCta />
    </main>
  );
}

/* ---------- Blog pages ---------- */

export function BlogIndex() {
  return (
    <main>
      <PageHero
        lines={[{ text: "Notes on" }, { text: "selling.", pink: true }]}
        lede="Short, practical posts on pages, offers and getting paid without living in your DMs. Written by Vinay."
      />
      <section className={s.list} aria-label="Posts">
        <PostGrid posts={POSTS} />
      </section>
      <ReadyCta />
    </main>
  );
}

function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className={t.prose}>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.type === "p") return <p key={i}>{b.text}</p>;
        const List = b.type === "ul" ? "ul" : "ol";
        return (
          <List key={i}>
            {b.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const post = POSTS.find((p) => p.slug === slug)!;
  const more = POSTS.filter((p) => p.slug !== slug);

  return (
    <main>
      <article className={t.article}>
        <header className={t.articleHead}>
          <a className={t.back} href="/blog">
            <ArrowRight />
            All posts
          </a>
          <p className={t.postMeta}>
            {formatDate(post.date)} · {readMinutes(post)} min read · By Vinay Juneja
          </p>
          <h1 className={t.articleTitle}>{post.title}</h1>
          <p className={t.articleLede}>{post.description}</p>
        </header>
        <PostCover post={post} large />
        <Prose blocks={post.body} />
        <aside className={t.articleCta} aria-labelledby="article-cta-title">
          <p id="article-cta-title" className={t.articleCtaTitle}>
            Want this done for you?
          </p>
          <p className={t.articleCtaText}>
            I write the offer, build the page and set up checkout and emails. Book a call and get a free video teardown of your
            current page within 24 hours.
          </p>
          <div className={t.articleCtaActions}>
            <BookCta />
            <a className={t.articleCtaLink} href="/check">
              Or audit my bio link first
              <ArrowRight />
            </a>
          </div>
        </aside>
      </article>
      <section className={s.list} aria-labelledby="more-posts">
        <h2 id="more-posts" className={s.listTitle}>
          Keep reading
        </h2>
        <PostGrid posts={more} />
      </section>
    </main>
  );
}
