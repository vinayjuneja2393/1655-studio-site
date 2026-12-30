import { AskButton } from "./ask-button";
import { POSTS } from "./blog-data";
import type { Industry } from "./industries-data";
import { Scene } from "./scenes";
import { EXTRA_OFFERS } from "./services-data";
import s from "./site.module.css";
import { ClientLinks, PostGrid, PriceTable, ReadyCta, rich } from "./studio";
import t from "./studio.module.css";
import { Arrow, BookCta, PageHero } from "./ui";

/** One page for one kind of client, for people comparing web designers, with the price near the top. */
export function IndustryPage({ page: c }: { page: Industry }) {
  return (
    <main>
      <PageHero topic={c.topic} lines={c.headline.map((text, i, all) => ({ text, pink: i === all.length - 1 }))} lede={c.lede}>
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>

      <div className={t.stageWrap}>
        <Scene kind={c.scene} large />
      </div>

      <section className={s.list} aria-labelledby="price-title">
        <h2 id="price-title" className={t.bigTitle}>
          {c.priceTitle}
        </h2>
        <PriceTable rows={c.priceRows} />
        <p className={s.sectionNote}>
          {c.priceNote} <a href="/#pricing">See everything you get</a>
        </p>
      </section>

      <section className={s.list} aria-labelledby="pages-title">
        <h2 id="pages-title" className={t.bigTitle}>
          {c.pagesTitle}
        </h2>
        <ol className={t.incGrid}>
          {c.pages.map((x) => (
            <li key={x.title} className={t.inc}>
              <h3 className={t.incTitle}>{x.title}</h3>
              <p className={t.incText}>{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.list} aria-labelledby="kinds-title">
        <h2 id="kinds-title" className={t.bigTitle}>
          {c.kindsTitle}
        </h2>
        <div className={t.serviceFaq}>
          {c.kinds.map((x) => (
            <div key={x.title}>
              <h3 className={t.incTitle}>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </section>

      {c.care && (
        <section className={`${s.list} ${t.band}`} data-tone="sage" aria-labelledby="care-title">
          <h2 id="care-title" className={t.bigTitle}>
            {c.care.title}
          </h2>
          <div className={t.serviceFaq}>
            {c.care.items.map((x) => (
              <div key={x.title}>
                <h3 className={t.incTitle}>{x.title}</h3>
                <p>{rich(x.text)}</p>
              </div>
            ))}
          </div>
          {c.care.note && <p className={s.sectionNote}>{c.care.note}</p>}
        </section>
      )}

      <section className={s.list} aria-labelledby="fit-title">
        <h2 id="fit-title" className={t.bigTitle}>
          Is this for you?
        </h2>
        <div className={t.fit}>
          {[
            { head: "Yes, if", icon: "✓", items: c.goodFit, yes: "" },
            { head: "Probably not, if", icon: "✕", items: c.notFit, yes: undefined },
          ].map((col) => (
            <div key={col.head} className={t.fitCol} data-yes={col.yes}>
              <p className={t.fitHead}>{col.head}</p>
              <ul className={t.fitList}>
                {col.items.map((x) => (
                  <li key={x}>
                    <span className={t.fitIcon} aria-hidden="true">
                      {col.icon}
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={s.list} aria-labelledby="faq-title">
        <h2 id="faq-title" className={t.bigTitle}>
          Before you book.
        </h2>
        <div className={t.serviceFaq}>
          {c.faq.map((f) => (
            <div key={f.q}>
              <h3 className={t.incTitle}>{f.q}</h3>
              <p>{rich(f.a)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.list} aria-labelledby="reading-title">
        <h2 id="reading-title" className={s.listTitle}>
          Read before you decide
        </h2>
        <PostGrid posts={POSTS.filter((post) => c.reading.includes(post.slug))} />
      </section>

      <section className={s.list} aria-labelledby="more-title">
        <h2 id="more-title" className={s.listTitle}>
          Only need one piece?
        </h2>
        <div className={t.others}>
          {EXTRA_OFFERS.map((o) => (
            <a key={o.name} className={t.other} href={o.href}>
              <span className={t.otherName}>{o.name}</span>
              <span className={t.otherShort}>{o.short}</span>
              <span className={t.otherGo} aria-hidden="true">
                <Arrow />
              </span>
            </a>
          ))}
        </div>
        <p className={s.sectionNote}>
          <a href="/services">See all services</a>. I also build websites for <ClientLinks except={c.path} />.
        </p>
      </section>

      <ReadyCta />
    </main>
  );
}
