import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { AskButton } from "./ask-button";
import { POSTS, formatDate, postHref, readMinutes, type Block, type Post } from "./blog-data";
import { DATES, FIRST_NOTE, PRICE_HEAD, STARTS_AT, WEEKS, WEEKS_NOTE } from "./home-data";
import { CONTRA_URL, EMAIL, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_NUMBER, WHATSAPP_URL, X_URL } from "./links";
import { PRIVACY, PRIVACY_LEDE, PRIVACY_UPDATED } from "./privacy-data";
import { GUIDES, GUIDES_CHECKED, guideHref } from "./guides-data";
import { INDUSTRIES } from "./industries-data";
import { Scene } from "./scenes";
import { Services, SketchArrow } from "./sections";
import { OFFERS, SERVICES, serviceHref } from "./services-data";
import s from "./site.module.css";
import { BlogArt } from "./blog-art";
import { Mark } from "./mark";
import t from "./studio.module.css";
import { Arrow, ArrowRight, AuditCta, BookCta, InstagramIcon, LinkedInIcon, PageHero, XIcon, type Surface } from "./ui";

/* ---------- Meet Vinay ---------- */

const BELIEFS = [
  "A price on the page beats “DM me for price”.",
  "Proof beats adjectives.",
  "One clear button beats five.",
  "You should be able to edit your own site.",
];

export function MeetVinay({ surface }: { surface?: Surface } = {}) {
  return (
    <section id="about" className={s.list} data-surface={surface} aria-labelledby="about-title">
      <p className={s.listTitle}>Meet the studio</p>
      <div className={t.meet}>
        <figure className={t.meetPhoto}>
          <Image
            src="/vinay-portrait.webp"
            alt="Vinay Juneja, founder of 1655 Studio"
            width={1536}
            height={2048}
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
            1655 is me. One person from the first call to launch day, so the person who hears your goals is the person who
            builds your page.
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
            <a
              className={t.social}
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinay on LinkedIn"
              title="Vinay on LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About page ---------- */

const ABOUT: [string, ReactNode][] = [
  ["What I make", "Sales pages, bio link pages and websites, with the copy, checkout and emails."],
  ["Who it’s for", "Creators, coaches and consultants who already sell a named offer, usually priced between $1,000 and $5,000."],
  ["Where I work", "Remote from India, on calls booked in your time zone."],
  ["What it costs", <>{STARTS_AT}. <a href="/#pricing">See what you get</a>.</>],
  ["How long it takes", DATES],
  [
    "How to reach me",
    <>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_NUMBER}</a>, or{" "}
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
    </>,
  ],
  [
    "Where else I am",
    <>
      <a href={CONTRA_URL} target="_blank" rel="noopener noreferrer">Contra</a>, where you can read reviews and hire me, and{" "}
      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
    </>,
  ],
];

export function AboutMain() {
  return (
    <main>
      <PageHero
        topic="Vinay Juneja, 1655 Studio"
        lines={[{ text: "One studio." }, { text: "One person.", pink: true }]}
        lede="1655 Studio is run by me, Vinay Juneja. I write and build sales pages and websites for creators, coaches and consultants, and set up the checkout and emails behind them."
      >
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>
      <MeetVinay />
      <section className={s.list} aria-labelledby="facts-title">
        <h2 id="facts-title" className={t.bigTitle}>
          The short version.
        </h2>
        <dl className={t.facts}>
          {ABOUT.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ReadyCta />
    </main>
  );
}

/* ---------- Blog ---------- */

/** Turns [words](href) into links and **words** into bold. Outside links open in a new tab. */
export function rich(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const outside = link[2].startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a key={i} href={link[2]} {...outside}>
        {link[1]}
      </a>
    );
  });
}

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

/* ---------- Closing CTA: a yes for people ready to talk, a free first step for everyone else ---------- */

export function ReadyCta() {
  return (
    <section className={t.ready} data-tone="pink" aria-labelledby="ready-title">
      <h2 id="ready-title" className={t.readyTitle}>
        Ready when <Mark kind="circle">you are.</Mark>
      </h2>
      <p className={t.readyText}>
        Book a 30-minute call. Within 24 hours you get a free video of what’s costing you buyers. Yours to keep either
        way.
      </p>
      <div className={t.readyActions}>
        <BookCta />
        <AuditCta label="Not yet? Audit my bio link" />
      </div>
    </section>
  );
}

/* ---------- Services pages ---------- */

/** Prices as a table. On a phone each row becomes its own block. */
export function PriceTable({ rows }: { rows: string[][] }) {
  return (
    <table className={t.priceTable}>
      <thead>
        <tr>
          {PRICE_HEAD.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {cells.map((cell, i) => (
              <td key={cell} data-label={PRICE_HEAD[i + 1]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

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

/** "coaches, consultants and therapists", each word a link to its own page. */
export function ClientLinks({ except }: { except?: string }) {
  const list = INDUSTRIES.filter((x) => x.path !== except);
  return list.map((x, i) => (
    <Fragment key={x.path}>
      {i > 0 && (i < list.length - 1 || x.name.includes(" and ") ? ", " : " and ")}
      <a href={x.path}>{x.name.toLowerCase()}</a>
    </Fragment>
  ));
}

export function ServicesIndex() {
  return (
    <main>
      <PageHero
        topic="Sales pages and websites for coaches"
        lines={[{ text: "Two plans." }, { text: "Four extras.", pink: true }]}
        lede="Build gets your website ready. Grow scales it with you over 4 months. If you need something smaller, there’s the Sprint. I also build sales and launch pages, move websites, write emails and funnels, and set up platforms like Kajabi and Skool."
      >
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>
      <Services title="All services" />
      <section id="how-it-works" className={s.list} aria-labelledby="weeks-title">
        <h2 id="weeks-title" className={t.bigTitle}>
          What happens after you book?
        </h2>
        <WeeksLine />
      </section>
      <ReadyCta />
    </main>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const sv = SERVICES.find((item) => item.slug === slug)!;
  const others = OFFERS.filter((o) => o.href !== serviceHref(slug));
  const reading = POSTS.filter((post) => post.service === slug);

  return (
    <main>
      <PageHero topic={sv.topic} lines={sv.headline.map((text, k, all) => ({ text, pink: k === all.length - 1 }))} lede={sv.lede}>
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>

      <section className={t.stageWrap} aria-labelledby="result-title">
        <Scene kind={sv.visual} large />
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
        <h2 id="includes-title" className={t.bigTitle}>
          {sv.includesTitle}
        </h2>
        <ol className={t.incGrid}>
          {sv.includes.map((x) => (
            <li key={x.title} className={t.inc}>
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

      <section className={s.list} aria-labelledby="cost-title">
        <h2 id="cost-title" className={t.bigTitle}>
          {sv.cost.title}
        </h2>
        <PriceTable rows={sv.cost.rows} />
        <p className={s.sectionNote}>
          {STARTS_AT}. {FIRST_NOTE} Only want this piece? Tell me on the call and I’ll price it on its own before you pay anything.{" "}
          <a href="/#pricing">See everything you get</a>
        </p>
      </section>

      <section className={s.list} aria-labelledby="fit-title">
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

      <section id="how-it-works" className={s.list} aria-labelledby="weeks-title">
        <h2 id="weeks-title" className={t.bigTitle}>
          What happens after you book?
        </h2>
        <WeeksLine />
      </section>

      {sv.faq && (
        <section className={s.list} aria-labelledby="service-faq-title">
          <h2 id="service-faq-title" className={t.bigTitle}>
            Before you book.
          </h2>
          <div className={t.serviceFaq}>
            {sv.faq.map((f) => (
              <div key={f.q}>
                <h3 className={t.incTitle}>{f.q}</h3>
                <p>{rich(f.a)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {reading.length > 0 && (
        <section className={s.list} aria-labelledby="reading-title">
          <h2 id="reading-title" className={s.listTitle}>
            Read before you decide
          </h2>
          <PostGrid posts={reading} />
        </section>
      )}

      <section className={s.list} aria-labelledby="more-title">
        <h2 id="more-title" className={s.listTitle}>
          Other services
        </h2>
        <LinkCards items={others.map((o) => ({ name: o.name, text: o.short, href: o.href }))} />
        <p className={s.sectionNote}>
          Not sure which one you need? <a href="/services">Compare all services</a> or see <a href="/industries">who I work with</a>.
        </p>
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
        if (b.type === "h3") return <h3 key={i}>{b.text}</h3>;
        if (b.type === "p") return <p key={i}>{rich(b.text)}</p>;
        if (b.type === "quote") return <blockquote key={i}>{rich(b.text)}</blockquote>;
        if (b.type === "img")
          return (
            <figure key={i}>
              {/* A small flat PNG already, so it skips the image optimiser. */}
              <Image src={b.src} alt={b.alt} width={b.width} height={b.height} unoptimized />
              <figcaption>{b.caption}</figcaption>
            </figure>
          );
        if (b.type === "table")
          return (
            <table key={i} data-wide={b.head.length > 3 || undefined}>
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map(([first, ...cells], row) => (
                  <tr key={row}>
                    <th scope="row">{first}</th>
                    {cells.map((c, col) => (
                      <td key={col} data-label={b.head[col + 1]}>
                        <span>{rich(c)}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        const List = b.type === "ul" ? "ul" : "ol";
        return (
          <List key={i}>
            {b.items.map((item) => (
              <li key={item}>{rich(item)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

/* ---------- Lists of pages: industries and guides ---------- */

function LinkCards({ items }: { items: { name: string; text: string; href: string }[] }) {
  return (
    <div className={t.others}>
      {items.map((x) => (
        <a key={x.name} className={t.other} href={x.href}>
          <span className={t.otherName}>{x.name}</span>
          <span className={t.otherShort}>{x.text}</span>
          <span className={t.otherGo} aria-hidden="true">
            <Arrow />
          </span>
        </a>
      ))}
    </div>
  );
}

export function IndustriesIndex() {
  return (
    <main>
      <PageHero
        topic="Who I work with"
        lines={[{ text: "You know it." }, { text: "I make it sell.", pink: true }]}
        lede="I build websites for people who get paid for what they know. The price is the same for everyone. What goes on the page isn’t, because a coach, a therapist and a keynote speaker each have to answer different questions. Pick yours."
      />
      <section className={s.list} aria-label="Kinds of clients">
        <LinkCards items={INDUSTRIES.map((x) => ({ name: x.topic, text: x.seoDescription, href: x.path }))} />
        <p className={s.sectionNote}>
          Not on the list? If you sell a service or a program under your own name, it still fits. <a href="/#pricing">See the two plans</a>
        </p>
      </section>
      <ReadyCta />
    </main>
  );
}

export function GuidesIndex() {
  return (
    <main>
      <PageHero
        topic="Website migration guides"
        lines={[{ text: "Move house." }, { text: "Keep the visitors.", pink: true }]}
        lede="Free guides for moving your website yourself: what to save first, what you have to rebuild, and how to keep your place on Google. No email needed."
      />
      <section className={s.list} aria-label="Guides">
        <LinkCards items={GUIDES.map((g) => ({ name: g.name, text: g.description, href: guideHref(g.slug) }))} />
        <p className={s.sectionNote}>
          Want it done for you? <a href="/services/website-migration">See how a move works</a>
        </p>
      </section>
      <ReadyCta />
    </main>
  );
}

export function GuidePage({ slug }: { slug: string }) {
  const guide = GUIDES.find((g) => g.slug === slug)!;
  return (
    <main>
      <article className={t.article}>
        <header className={t.articleHead}>
          <a className={t.back} href="/guides">
            <ArrowRight />
            All guides
          </a>
          <p className={t.postMeta}>
            Facts and prices checked on {formatDate(GUIDES_CHECKED)} · By <a href="/about">Vinay Juneja</a>
          </p>
          <h1 className={t.articleTitle}>{guide.title}</h1>
          <p className={t.articleLede}>{guide.description}</p>
        </header>
        <div className={t.guideArt}>
          <Scene kind="move" large />
        </div>
        <Prose blocks={guide.body} />
        <aside className={t.articleCta} aria-labelledby="article-cta-title">
          <p id="article-cta-title" className={t.articleCtaTitle}>
            Want it moved for you?
          </p>
          <p className={t.articleCtaText}>
            I list the old pages, write and build the new ones and set up the redirects. Book a call and get a free video of
            what I’d fix on your site within 24 hours.
          </p>
          <div className={t.articleCtaActions}>
            <BookCta />
            <a className={t.articleCtaLink} href="/services/website-migration">
              See what a move includes
              <ArrowRight />
            </a>
          </div>
        </aside>
      </article>
      <section className={s.list} aria-labelledby="more-guides">
        <h2 id="more-guides" className={s.listTitle}>
          Other guides
        </h2>
        <LinkCards
          items={GUIDES.filter((g) => g.slug !== slug).map((g) => ({ name: g.name, text: g.description, href: guideHref(g.slug) }))}
        />
      </section>
    </main>
  );
}

export function PrivacyMain() {
  return (
    <main>
      <article className={t.article}>
        <header className={t.articleHead}>
          <p className={t.postMeta}>Updated {formatDate(PRIVACY_UPDATED)}</p>
          <h1 className={t.articleTitle}>Privacy policy</h1>
          <p className={t.articleLede}>{PRIVACY_LEDE}</p>
        </header>
        <Prose blocks={PRIVACY} />
      </article>
    </main>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const post = POSTS.find((p) => p.slug === slug)!;
  const others = POSTS.filter((p) => p.slug !== slug);
  // The closest reads first: posts that lead to the same service, then the newest.
  const more = [...others.filter((p) => p.service === post.service), ...others.filter((p) => p.service !== post.service)].slice(0, 6);
  const service = SERVICES.find((sv) => sv.slug === post.service)!;

  return (
    <main>
      <article className={t.article}>
        <header className={t.articleHead}>
          <a className={t.back} href="/blog">
            <ArrowRight />
            All posts
          </a>
          <p className={t.postMeta}>
            {post.updated ? `Updated ${formatDate(post.updated)}` : formatDate(post.date)} · {readMinutes(post)} min read · By{" "}
            <a href="/about">Vinay Juneja</a>
          </p>
          <h1 className={t.articleTitle}>{post.title}</h1>
          <p className={t.articleLede}>{post.description}</p>
        </header>
        <PostCover post={post} large />
        <Prose blocks={post.body} />
        <p className={t.author}>
          <strong>Vinay Juneja</strong> runs <a href="/about">1655 Studio</a>, a one-person studio that writes and builds{" "}
          <a href="/services">websites and sales pages</a> for coaches, creators and consultants. Find him on{" "}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          or{" "}
          <a href={X_URL} target="_blank" rel="noopener noreferrer">
            X
          </a>
          .
        </p>
        <aside className={t.articleCta} aria-labelledby="article-cta-title">
          <p id="article-cta-title" className={t.articleCtaTitle}>
            Want this done for you?
          </p>
          <p className={t.articleCtaText}>
            I write the offer, build the page and set up checkout and emails. Book a call and get a free video teardown of your
            current page within 24 hours. See what’s included:{" "}
            <a href={serviceHref(service.slug)}>{service.topic}</a>.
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
