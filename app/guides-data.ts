// The migration guides at /guides/<slug>. Every limit and price below was read on the platform's own help or pricing
// page on the date in GUIDES_CHECKED. When one changes, change it here and move that date.

import { h2, h3, ol, p, table, ul, type Block } from "./blog-data";

export const GUIDES_CHECKED = "2026-12-28";

export type Guide = {
  slug: string;
  /** Short name for menus and lists: "Linktree or Stan to a website". */
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Two short lines for the share card. */
  cover: [string, string];
  body: Block[];
};

const GOOGLE = "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes";
const FRAMER_PRICES = "https://www.framer.com/pricing";
const FRAMER_REDIRECTS = "https://www.framer.com/help/articles/how-to-setup-redirects-to-maintain-seo-ranking/";
const FRAMER_CSV = "https://www.framer.com/academy/lessons/csv-import";

/** What Framer costs and which plan a move needs. The same for every guide that ends in Framer. */
const framerPlans = [
  h2("Which Framer plan do you need?"),
  table(
    ["", "Basic", "Pro"],
    ["Price, paid yearly", "$10 a month", "$30 a month"],
    ["Pages you design", "30", "150"],
    ["Blog posts and other CMS items", "1,000", "2,500"],
    ["Redirects from old addresses", "Not listed", "Yes"],
  ),
  p(`These are from [Framer’s pricing page](${FRAMER_PRICES}) on 28 December 2026. The free plan can’t use your own domain.`),
  p("The last row decides it. If any page address is going to change, you need redirects, and Framer lists those under Pro. If every page can keep its exact address, Basic can be enough."),
];

/** The part that protects your place on Google. */
const redirects = (example: string) => [
  h2("Send the old addresses to the new ones"),
  p("A redirect is a rule that says: this page moved, go here instead. People with an old link never see an error, and Google learns where everything went."),
  p(`In Framer, open Site Settings, then Hosting, then [Redirects](${FRAMER_REDIRECTS}). ${example}`),
  p(`Three things [Google asks for](${GOOGLE}):`),
  ul(
    "Send each old page to the page that replaces it. Don’t point them all at the home page, because Google can treat that as an error.",
    "Go straight there. One redirect leading to another slows people down.",
    "Keep the redirects for at least a year.",
  ),
];

const afterwards = [
  h2("The day you switch, and the weeks after"),
  ol(
    "Open every page on a phone. Tap every button. Send yourself a test booking or payment.",
    "Try ten old addresses by hand and check that each one lands on the right page.",
    "In Google Search Console, submit the new sitemap.",
    "Look at Search Console once a week for a month. Fix any page it can’t find.",
  ),
  p(`Expect your place in search to wobble. Google says that’s normal while it reads the site again, and that a small or medium site [takes a few weeks](${GOOGLE}). It also says proper redirects don’t cost you the value of your old links.`),
];

const HELP = h2("Rather not do it yourself?");
const helpText = p("That’s a job I do. I list your old pages, write and build the new ones, set up the redirects and check it all afterwards. [See how a move works and what it costs](/services/website-migration).");

export const GUIDES: Guide[] = [
  {
    slug: "linktree-or-stan-to-website",
    name: "Linktree or Stan to a website",
    title: "How to move from Linktree or Stan Store to your own website",
    seoTitle: "Move from Linktree or Stan Store to a website",
    description: "What to save first, what to put on the new page, how to handle people who already pay you, and how to forward your old link.",
    date: "2026-12-28",
    cover: ["From a list of links", "to a page that sells."],
    body: [
      p("A Linktree or a Stan Store is a good start. You move on when people keep asking you what you sell, what it costs and whether it’s for them. A list of buttons can’t answer that. A page can."),
      p("The move takes a few steps, and the order matters, because some people may already be paying you through the old link."),
      h2("The short version"),
      ol(
        "Save your links, files, customers and email addresses.",
        "Build one page around your main offer.",
        "Move the people who already pay you, before you cancel anything.",
        "Change the link in every bio.",
        "Forward the old link for a while, then close it.",
      ),
      h2("Is it worth moving?"),
      ul(
        "**Yes,** if you sell a program, a course or a service people think about before paying.",
        "**Yes,** if you want to show up on Google under your own name.",
        "**Not yet,** if you sell a few small downloads and they sell fine. Stay where you are.",
      ),
      p("Still deciding? Read [Stan Store or your own website](/blog/stan-store-vs-your-own-website), or [Linktree or a home base](/blog/linktree-vs-home-base)."),
      h2("What to save before you touch anything"),
      table(
        ["Save this", "On Linktree", "On Stan Store"],
        ["Your links", "Copy each one, and note which get the most taps", "Copy the external links"],
        ["What you sell", "Usually lives somewhere else already", "Titles, descriptions, prices and every file"],
        ["Your people", "Any email addresses you’ve collected", "Customers, email sign-ups, and who pays you every month"],
        ["Kind words", "Screenshots of anything on the page", "Reviews on your products"],
      ),
      h2("Build the page around one offer"),
      p("Don’t copy the list of links across. That brings the old problem with you. Start with the one thing you most want to sell, and answer these in order:"),
      ol(
        "Who is it for, and what changes for them?",
        "What do they get?",
        "Why should they believe you?",
        "What does it cost?",
        "What do they tap?",
      ),
      p("Everything else goes lower down: the podcast, the freebie, the smaller products. More on that in [what goes on the first screen](/blog/sales-page-first-screen)."),
      h2("Use a domain you own"),
      p("Buy yourname.com, or something close. It’s the one part of this you should never rent from a tool. Next time you change platforms, the address stays the same and nobody has to update a link."),
      h2("Moving off Stan: people who already pay you"),
      p("This is the step to be careful with."),
      ul(
        "**Memberships keep charging.** Stan’s help page says that if you cancel your account, you have to [cancel your customers’ memberships yourself](https://help.stan.store/article/26-how-to-cancel-or-pause-your-customers-subscription), or they’ll still be charged.",
        "**Move them first.** Set up the new payment link, tell people the date, and cancel each old membership once they’ve switched.",
        "**Course students need their lessons.** If your course is hosted on Stan, set it up in its new place and invite everyone before you close the old one.",
        "**Take your money out.** Stan suggests [cashing out your income](https://help.stan.store/article/354-can-i-pause-my-account) before you cancel.",
      ),
      p("Stan can’t be paused, but you can cancel and come back. It says [your products and account are kept](https://help.stan.store/article/102-how-to-cancel-your-stan-account), so you can cancel without deleting anything."),
      h2("Change the link everywhere"),
      p("The bio is the obvious one. These get forgotten:"),
      ul("TikTok, YouTube, LinkedIn, Threads and Pinterest profiles", "YouTube descriptions and podcast show notes", "Your email signature and welcome emails", "Pinned posts and saved replies", "Printed cards and QR codes"),
      h2("Forward the old link"),
      p("Old posts still point to your Linktree. It [doesn’t support custom domains](https://linktr.ee/help/articles/6571689-about-custom-domains), so you can’t turn that address into your website. What it does have is a [Redirect setting](https://linktr.ee/help/articles/5434176-redirect-linktree-one-link) that sends every visitor straight to one link. Point it at your new page and leave it on for a few months."),
      p("On Stan, keep the page up with a single link to your new site until the visits dry up."),
      h2("Questions people ask"),
      h3("Will I lose followers or sales during the move?"),
      p("Not if both pages work at the same time for a while. Build the new one quietly, test a payment, and only then change your bio."),
      h3("Can I keep Stan for small products?"),
      p("Yes. Put your main offer at the top of your own page and link to the store further down."),
      h3("Does Google care about my old Linktree?"),
      p("Very little. A new site on your own domain starts fresh, which is one more reason to get it up early."),
      HELP,
      helpText,
    ],
  },
  {
    slug: "squarespace-or-wix-to-framer",
    name: "Squarespace or Wix to Framer",
    title: "How to move from Squarespace or Wix to Framer without losing your Google visitors",
    seoTitle: "Move from Squarespace or Wix to Framer",
    description: "What you can take with you, what you have to rebuild, which Framer plan you need, and how to keep your place on Google.",
    date: "2026-12-28",
    cover: ["Squarespace or Wix", "to Framer, safely."],
    body: [
      p("You can’t press a button and move a Squarespace or Wix site to Framer. The design has to be rebuilt. Your words, your posts and your place on Google can come with you, if you do things in the right order."),
      h2("The short version"),
      ol(
        "List every page address on the old site.",
        "Save the text, images, posts and contacts while the old site is still live.",
        "Build the new site in Framer, and keep the same addresses where you can.",
        "Redirect the addresses that changed.",
        "Point your domain at Framer. Leave your email settings alone.",
        "Cancel the old site a few weeks later, not on the same day.",
      ),
      h2("What comes with you"),
      table(
        ["", "Squarespace", "Wix"],
        ["The design", "No. You rebuild it.", "No. A Wix site [only runs on Wix](https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere)."],
        ["Blog posts", "[One blog page](https://support.squarespace.com/hc/en-us/articles/206566687-Export-your-site-content), as an .xml file made for WordPress", "[No export](https://support.wix.com/en/article/wix-blog-request-exporting-blog-posts-to-other-platforms). You copy them over."],
        ["Images", "[One at a time](https://support.squarespace.com/hc/en-us/articles/205814028-Import-to-and-export-from-your-site), not in bulk", "Use your own originals if you have them"],
        ["Contacts and products", "Yes, as .csv files", "Look for an export in each app before you cancel"],
        ["Your domain", "Yes. A transfer [can take up to 15 days](https://support.squarespace.com/hc/en-us/articles/205812338-Transfer-a-domain-away-from-Squarespace).", "Yes. A transfer [usually takes up to 7 days](https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749)."],
      ),
      ...framerPlans,
      h2("List every page you have"),
      p("Both platforms make a list for you. Add /sitemap.xml to the end of your web address and open it. Copy every address into a sheet with three columns: old address, new address, and what happens to it (keep, merge or drop)."),
      p("Then check which ones matter. In Search Console, look at which pages get clicks from Google. Those need the most care."),
      h2("Move your blog posts"),
      p(`Framer keeps posts in a CMS, and you can [import them from a spreadsheet](${FRAMER_CSV}). Each row is a post. It needs a column for the last part of the address (Framer calls it the slug), and images as full web addresses.`),
      ul(
        "**From Squarespace,** export the .xml file and turn it into a .csv. Free converters do this. Tidy the text while you’re there.",
        "**From Wix,** copy the posts by hand. With more than thirty or so, only move the ones people still read.",
        "**Do it before you cancel.** Framer fetches images from the addresses in your sheet, so the old site has to be online.",
        "**Check the image descriptions.** They often go missing on the way.",
      ),
      ...redirects("Wix puts posts at /post/name, for example. If yours will live at /blog/name, one rule with a wildcard moves all of them."),
      h2("Point the domain, and don’t break your email"),
      p("Your domain can stay with whoever you bought it from. You only change where it points. If your email runs on the same domain, its settings sit right next to the ones you’re changing."),
      ol(
        "Take a screenshot of every DNS record first. On Wix you can export them.",
        "Change only the records Framer tells you to.",
        "Leave anything marked MX alone. That’s your email.",
        "Send yourself a test email an hour later.",
      ),
      p("If you want to move the domain to a new company as well, do that a month later. One change at a time."),
      ...afterwards,
      h2("Questions people ask"),
      h3("How long should I keep the old site?"),
      p("Until the new one has been live for a few weeks and you’ve checked that nothing is missing. After that you can cancel it. The redirects live in Framer, so they keep working."),
      h3("Is Framer better than Squarespace or Wix?"),
      p("It’s better if design matters to you and your site is mostly pages and posts. If you run a shop, or you lean on Wix’s booking or member areas, staying put is often the smarter choice."),
      h3("Can I make the new site look exactly the same?"),
      p("Close, yes. Most people take the chance to fix the pages that weren’t working."),
      HELP,
      helpText,
    ],
  },
  {
    slug: "wordpress-to-framer",
    name: "WordPress to Framer",
    title: "How to move from WordPress to Framer, step by step",
    seoTitle: "Move from WordPress to Framer, step by step",
    description: "When to leave WordPress and when to stay, how to export your posts, what replaces your plugins, and how to keep your Google visitors.",
    date: "2026-12-28",
    cover: ["WordPress to Framer,", "without the panic."],
    body: [
      p("People leave WordPress when looking after the site takes more time than using it: updates, plugins, a theme nobody dares to touch. Framer takes that away. It also can’t do everything WordPress can, so the first step is checking that you should move at all."),
      h2("Should you move?"),
      table(
        ["Your site is mostly", "What I’d do"],
        ["Pages and a blog", "Move. This is what Framer is good at."],
        ["A shop on WooCommerce", "Stay, or move to a shop platform instead."],
        ["A course or members’ area", "Move the pages to Framer and the course to a [course platform](/services/platforms)."],
        ["Thousands of posts", "Count them first. Framer’s plans have limits, below."],
      ),
      h2("The short version"),
      ol(
        "Make a full backup.",
        "List your pages, posts and plugins.",
        "Export the posts and turn them into a spreadsheet.",
        "Rebuild the pages in Framer and import the posts.",
        "Redirect every address that changed.",
        "Point the domain, check your email, and keep the old hosting for a while.",
      ),
      ...framerPlans,
      h2("Make a backup first"),
      p("Back up the files and the database. Your host may have a button for it, and plugins like UpdraftPlus do it too. You won’t delete the old site for weeks, but a backup means nothing you do next can hurt."),
      h2("Write down what your plugins do"),
      p("Go through the list one by one. For each, write what it does for a visitor, not what it’s called."),
      table(
        ["What the plugin does", "In Framer"],
        ["Titles and descriptions for search", "Built in"],
        ["Redirects", "Built in on Pro"],
        ["Contact forms", "Built in, or a form tool you already use"],
        ["Speed, caching, security, backups", "Not needed. Framer hosts the site."],
        ["Bookings, payments, memberships", "Link to a tool like Cal.com, Stripe or your course platform"],
      ),
      h2("Export your posts"),
      p("In WordPress, go to Tools, then [Export](https://wordpress.org/documentation/article/tools-export-screen/), and download the file. It’s an .xml file with your posts, pages, categories and authors."),
      p(`Framer reads spreadsheets, so that file has to become a .csv. A converter does it, or you can export straight to .csv with a plugin like WP All Export. [Framer’s own guide](https://www.framer.com/guides/wordpress-to-framer-step-by-step/) covers the details. The parts that trip people up:`),
      ul(
        "**One column has to be the slug,** the last part of the address, in small letters with dashes. Keep the ones you have, so fewer addresses change.",
        "**Images need their full address,** starting with https. Framer fetches them from there, so the old site has to be online.",
        "**Dates need one format.** Framer wants 2026-12-28T09:00:00Z.",
        "**Shortcodes come along as text.** Anything in [square brackets] was made by a plugin. Take it out.",
        "**Image descriptions often go missing.** Check a few posts after the import.",
      ),
      p(`Try it with five posts first. When those look right, [import the rest](${FRAMER_CSV}).`),
      ...redirects("If your posts have dates in their address, like /2022/07/18/my-post, a rule with wildcards can move all of them at once."),
      h2("Before you cancel the hosting"),
      p("WordPress hosting often comes with more than the website. Check these first:"),
      ul(
        "**Email.** If you@yourname.com runs through the same company, move it before you cancel, or keep a small email plan there.",
        "**The domain.** It may be registered there too. It can stay. You only need to change where it points.",
        "**Other sites.** Old landing pages and test sites may live on the same account.",
      ),
      p("I’d keep the hosting for one more month. It costs a little and saves you if something was missed."),
      ...afterwards,
      h2("Questions people ask"),
      h3("Will I lose my Google traffic?"),
      p("Nobody can promise you won’t see a dip. The things that cause a lasting drop are pages that vanish and redirects that were never set up, and both are in your hands."),
      h3("Can I keep the blog on WordPress?"),
      p("Yes, on an address like blog.yourname.com. You’d still have a WordPress site to look after, though, which is usually what people want to get away from."),
      h3("Do I need to know how to code?"),
      p("No. The fiddly part is the spreadsheet, not the website."),
      HELP,
      helpText,
    ],
  },
];

export const guideHref = (slug: string) => `/guides/${slug}`;
