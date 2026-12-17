import { CopyEmail } from "./copy-email";
import { FaqList } from "./faq-list";
import { Intro } from "./intro";
import { BOOK_LABEL, CAL_URL } from "./links";
import { Mark } from "./mark";
import { CONTACT, RowLink } from "./rows";
import { HowIHelp, Pricing, Services, Tools, Work } from "./sections";
import s from "./site.module.css";
import { BlogPreview, MeetVinay, ReadyCta } from "./studio";
import t from "./studio.module.css";
import { Arrow, ArrowRight, Roll, fade, rise, slide } from "./ui";
import { Weeks } from "./weeks";

const HEADLINE = [
  { text: "Your content", pink: false },
  { text: "sells.", pink: false, mark: "circle" },
  { text: "Your page", pink: false, mark: "underline" },
  { text: "should too.", pink: true },
] as const;

/** The hero's marked words. Each delay starts after the lines are up, since the rise mask would clip the pen. */
function HeadlineLine({ line }: { line: (typeof HEADLINE)[number] }) {
  if (!("mark" in line)) return line.text;
  if (line.mark === "circle")
    return (
      <Mark kind="circle" drawAt={1.01}>
        {line.text}
      </Mark>
    );
  return (
    <>
      Your{" "}
      <Mark kind="underline" drawAt={1.46}>
        page
      </Mark>
    </>
  );
}

/** Delays count from --in-base in site.module.css: just before the curtains clear, or at once when the intro is skipped. */
export function HomeMain() {
  return (
    <main>
      <Intro />
      <section className={s.hero}>
        <h1 className={s.homeTitle} aria-label={HEADLINE.map((l) => l.text).join(" ")}>
          {HEADLINE.map((l, i) => (
            <span key={l.text} className={s.lineMask}>
              <span className={`${s.line} ${l.pink ? s.pinkText : ""}`} {...rise(i * 0.07)}>
                <HeadlineLine line={l} />
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className={s.heroFoot}>
          <p className={s.lede} {...slide()}>
            I build sales pages for creators, coaches and consultants. I write the copy and set up checkout and emails
            so buyers can book or pay straight from your bio link.
          </p>

          <div className={s.heroActions}>
            <a
              className={s.cta}
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              {...fade(0.45)}
            >
              <Roll>{BOOK_LABEL}</Roll>
              <span className={s.ctaIcon}>
                <Arrow />
              </span>
            </a>
            <a className={s.ctaGhost} href="/check" {...fade(0.5)}>
              <Roll>Audit my bio link</Roll>
              <ArrowRight />
            </a>
            <p className={s.ctaNote} {...fade(0.55)}>
              30 minutes. Within 24 hours of booking, a video of what’s costing you buyers.
            </p>
          </div>
        </div>
      </section>

      <HowIHelp surface="warm" />
      <Services surface="soft" />
      <Work surface="base" />
      <Pricing surface="warm" />
      <Weeks surface="base" />
      <MeetVinay surface="soft" />
      <Tools surface="sun" />
      <BlogPreview surface="base" />

      <section id="faq" className={s.list} data-surface="warm" aria-labelledby="faq-title">
        <p className={s.listTitle}>FAQs</p>
        <div className={t.sectionHead}>
          <h2 id="faq-title" className={t.bigTitle}>
            Frequently asked <Mark kind="underline">questions.</Mark>
          </h2>
        </div>
        <FaqList />
      </section>

      <ReadyCta surface="invert" />

      <section id="contact" className={s.list} data-surface="base" aria-labelledby="contact-title">
        <h2 id="contact-title" className={s.listTitle}>
          Get in touch
        </h2>
        <div className={s.rows}>
          {CONTACT.map((row) => (
            <div key={row.label} className={s.rowWrap}>
              <RowLink row={row} />
              {row.copy && <CopyEmail />}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
