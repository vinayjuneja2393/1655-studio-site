import { AskButton } from "./ask-button";
import { POSTS } from "./blog-data";
import { COACH_PAGE as c } from "./coach-page-data";
import { SERVICES, serviceHref } from "./services-data";
import s from "./site.module.css";
import { PostGrid, ReadyCta, rich } from "./studio";
import t from "./studio.module.css";
import { Arrow, BookCta, PageHero, pad } from "./ui";

const READING = ["web-designers-for-coaches", "coaching-website-cost", "stan-store-vs-your-own-website"];

/** /websites-for-coaches: one page for people comparing web designers, with the price near the top. */
export function CoachPage() {
  return (
    <main>
      <PageHero topic={c.topic} lines={c.headline.map((text, i, all) => ({ text, pink: i === all.length - 1 }))} lede={c.lede}>
        <div className={s.heroActions}>
          <BookCta />
          <AskButton />
        </div>
      </PageHero>

      <section className={s.list} aria-labelledby="price-title">
        <p className={s.listTitle}>Coaching website prices</p>
        <h2 id="price-title" className={t.bigTitle}>
          {c.priceTitle}
        </h2>
        <table className={t.priceTable}>
          <thead>
            <tr>
              {c.priceHead.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.priceRows.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {cells.map((cell, i) => (
                  <td key={cell} data-label={c.priceHead[i + 1]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.sectionNote}>
          {c.priceNote} <a href="/#pricing">See everything in each plan</a>
        </p>
      </section>

      <section className={s.list} aria-labelledby="pages-title">
        <p className={s.listTitle}>What’s on a coaching website</p>
        <h2 id="pages-title" className={t.bigTitle}>
          {c.pagesTitle}
        </h2>
        <ol className={t.incGrid}>
          {c.pages.map((x, k) => (
            <li key={x.title} className={t.inc}>
              <span className={t.incCircle}>{pad(k + 1)}</span>
              <h3 className={t.incTitle}>{x.title}</h3>
              <p className={t.incText}>{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.list} aria-labelledby="kinds-title">
        <p className={s.listTitle}>Built around how your clients choose</p>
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

      <section className={s.list} aria-labelledby="fit-title">
        <p className={s.listTitle}>Fit</p>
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

      <section className={s.list} aria-labelledby="coach-faq-title">
        <p className={s.listTitle}>Questions</p>
        <h2 id="coach-faq-title" className={t.bigTitle}>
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

      <section className={s.list} aria-labelledby="coach-reading-title">
        <h2 id="coach-reading-title" className={s.listTitle}>
          Read before you decide
        </h2>
        <PostGrid posts={POSTS.filter((post) => READING.includes(post.slug))} />
      </section>

      <section className={s.list} aria-labelledby="coach-more-title">
        <h2 id="coach-more-title" className={s.listTitle}>
          Only need one piece?
        </h2>
        <div className={t.others}>
          {SERVICES.filter((o) => o.slug !== "home-base").map((o) => (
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
