"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { POSTS, formatDate, postHref, readMinutes, type Block, type Post } from "./blog-data";
import { CONCEPTS, WEEKS, WEEKS_NOTE } from "./home-data";
import { INSTAGRAM_URL, X_URL } from "./links";
import { BookCta, ConceptCard, Services, pad } from "./sections";
import { SERVICES, serviceHref } from "./services-data";
import s from "./site.module.css";
import t from "./studio.module.css";
import { Arrow, ArrowRight, OUT_EASE, PageHero, Roll } from "./ui";
import { Wordmark } from "./wordmark";

/* ---------- Header nav: Services opens a menu of the four services; hover on a mouse, tap or Enter anywhere ---------- */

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
        <AnimatePresence>
          {open && (
            <motion.div
              id="services-menu"
              className={t.dropdown}
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
              transition={{ duration: 0.2, ease: OUT_EASE }}
            >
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <a className={t.navLink} href="/#work">
        Work
      </a>
      <a className={t.navLink} href="/#how-it-works">
        Process
      </a>
      <a className={t.navLink} href="/blog">
        Blog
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

export function MeetVinay() {
  return (
    <section id="about" className={s.list} aria-labelledby="about-title">
      <p className={s.listTitle}>Meet the studio</p>
      <div className={t.meet}>
        {/* Photo slot: the brand tile stands in until Vinay's portrait goes in /public. */}
        <div className={t.meetPhoto}>
          <Wordmark className={t.meetMark} />
          <span className={t.meetCaption}>Vinay Juneja · Founder</span>
        </div>
        <div className={t.meetBody}>
          <h2 id="about-title" className={t.bigTitle}>
            Hey, I’m Vinay.
          </h2>
          <p className={t.meetLead}>
            1655 is me. One person, from the first call to launch day. No account managers, no handoffs, no one learning on
            your project.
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
          <p className={t.meetLinks}>
            <a className={t.headLink} href={X_URL} target="_blank" rel="noopener noreferrer">
              Say hi on X
              <Arrow />
            </a>
            <a className={t.headLink} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram
              <Arrow />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Blog ---------- */

function PostCover({ post, large }: { post: Post; large?: boolean }) {
  return (
    <div className={`${t.postCover} ${large ? t.postCoverLarge : ""}`} data-tone={post.tone} aria-hidden="true">
      <span className={t.coverText}>
        {post.cover[0]}
        <br />
        {post.cover[1]}
      </span>
      <span className={t.coverMark}>1655 / Blog</span>
    </div>
  );
}

export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className={t.postGrid}>
      {posts.map((post, i) => (
        <motion.article
          key={post.slug}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: OUT_EASE, delay: i * 0.06 }}
        >
          <a className={t.postLink} href={postHref(post.slug)}>
            <PostCover post={post} />
            <p className={t.postMeta}>
              {formatDate(post.date)} · {readMinutes(post)} min read
            </p>
            <h3 className={t.postTitle}>{post.title}</h3>
            <p className={t.postDesc}>{post.description}</p>
          </a>
        </motion.article>
      ))}
    </div>
  );
}

export function BlogPreview() {
  return (
    <section id="blog" className={s.list} aria-labelledby="blog-title">
      <p className={s.listTitle}>From the blog</p>
      <div className={t.sectionHead}>
        <h2 id="blog-title" className={t.bigTitle}>
          Notes on selling without DMs.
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

/* ---------- Closing CTA: "Not yet" is a fine answer too ---------- */

export function ReadyCta() {
  const [notYet, setNotYet] = useState(false);
  const alt = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (notYet) alt.current?.focus();
  }, [notYet]);

  return (
    <section className={t.ready} aria-labelledby="ready-title">
      <h2 id="ready-title" className={t.readyTitle}>
        Ready when
        <br />
        you are.
      </h2>
      <div className={t.readyActions}>
        <BookCta label="Yes, book a call" />
        {notYet ? (
          <a ref={alt} className={t.readyNo} href="/check">
            Fair. Start with the free Path Check
            <ArrowRight />
          </a>
        ) : (
          <button type="button" className={s.ctaGhost} onClick={() => setNotYet(true)}>
            <Roll>Not yet</Roll>
          </button>
        )}
      </div>
    </section>
  );
}

/* ---------- Services pages ---------- */

function MiniWeeks() {
  return (
    <>
      <ol className={t.miniWeeks}>
        {WEEKS.map((w) => (
          <li key={w.label}>
            <p className={t.weekLabel}>{w.label}</p>
            <p className={t.miniTitle}>{w.title}</p>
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
        </div>
      </PageHero>
      <Services title="All services" />
      <section className={s.list} aria-labelledby="weeks-title">
        <p className={s.listTitle}>How it works</p>
        <h2 id="weeks-title" className={t.bigTitle}>
          Week by week.
        </h2>
        <MiniWeeks />
      </section>
      <ReadyCta />
    </main>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const index = SERVICES.findIndex((sv) => sv.slug === slug);
  const sv = SERVICES[index];
  const concepts = CONCEPTS.filter((c) => c.services.includes(slug));
  const others = SERVICES.filter((o) => o.slug !== slug);

  return (
    <main>
      <PageHero lines={sv.headline.map((text, k, all) => ({ text, pink: k === all.length - 1 }))} lede={sv.lede}>
        <div className={s.heroActions}>
          <BookCta />
          <a className={s.ctaGhost} href="/services">
            <Roll>All services</Roll>
            <ArrowRight />
          </a>
        </div>
      </PageHero>

      <section className={s.list} aria-labelledby="fit-title">
        <p className={s.listTitle}>
          {pad(index + 1)} · {sv.name}
        </p>
        <h2 id="fit-title" className={t.bigTitle}>
          Is this for you?
        </h2>
        <div className={t.fit}>
          <div className={t.fitCol} data-yes="">
            <p className={t.fitHead}>Yes, if</p>
            <ul className={t.fitList}>
              {sv.goodFit.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className={t.fitCol}>
            <p className={t.fitHead}>Probably not, if</p>
            <ul className={t.fitList}>
              {sv.notFit.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={s.list} aria-labelledby="includes-title">
        <p className={s.listTitle}>What you get</p>
        <h2 id="includes-title" className={t.bigTitle}>
          Everything, handled.
        </h2>
        <div className={t.incGrid}>
          {sv.includes.map((x, k) => (
            <div key={x.title} className={t.inc}>
              <span className={t.incNum}>{pad(k + 1)}</span>
              <h3 className={t.incTitle}>{x.title}</h3>
              <p className={t.incText}>{x.text}</p>
            </div>
          ))}
        </div>
        <p className={s.sectionNote}>Works with {sv.platforms.join(" · ")}. Fixed price, shown on a short plan call.</p>
      </section>

      {concepts.length > 0 && (
        <section className={s.list} aria-labelledby="concepts-title">
          <p className={s.listTitle}>Concepts</p>
          <h2 id="concepts-title" className={t.bigTitle}>
            What this could look like.
          </h2>
          <div className={`${t.workGrid} ${t.workGridTop}`}>
            {concepts.map((c) => (
              <ConceptCard key={c.name} c={c} i={CONCEPTS.indexOf(c)} />
            ))}
          </div>
        </section>
      )}

      <section className={s.list} aria-labelledby="weeks-title">
        <p className={s.listTitle}>How it works</p>
        <h2 id="weeks-title" className={t.bigTitle}>
          Week by week.
        </h2>
        <MiniWeeks />
      </section>

      <section className={s.list} aria-labelledby="more-title">
        <h2 id="more-title" className={s.listTitle}>
          More services
        </h2>
        <div className={s.rows}>
          {others.map((o) => (
            <a key={o.slug} className={s.rowLink} href={serviceHref(o.slug)}>
              <span className={s.rowLabel}>{o.name}</span>
              <span className={s.rowDetail}>{o.short}</span>
              <Arrow />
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
              Or check my page first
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
