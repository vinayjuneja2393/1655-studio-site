// Blog posts. Each one has its own folder under app/blog/<slug>; the text lives here so the
// index, the post page, the sitemap, the schema and llms-full.txt all read the same words.

import { PLANS, money } from "./home-data";

const [DEBUT] = PLANS;

// Text can hold [links](https://example.com); PostPage turns them into anchors.
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Set when the post has been rewritten. Same format. */
  updated?: string;
  /** Two short lines for the cover art. */
  cover: [string, string];
  tone: "pink" | "yellow" | "coral";
  /** The service this post leads to. The two pages link to each other. */
  service: string;
  body: Block[];
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });
const ol = (...items: string[]): Block => ({ type: "ol", items });
const table = (head: string[], ...rows: string[][]): Block => ({ type: "table", head, rows });

export const POSTS: Post[] = [
  {
    slug: "web-designers-for-coaches",
    service: "sales-pages",
    title: "Web designers for coaches: 10 with public prices (2027)",
    description:
      "Ten web designers and studios that build websites for coaches, with the price each one publishes, the platform they build on and who each one suits.",
    date: "2026-12-21",
    cover: ["Ten names.", "Ten prices."],
    tone: "yellow",
    body: [
      p("I’m on this list, so I have a side in it. Nobody paid to be here, and I haven’t worked with the other nine. Every price comes from that company’s own site, checked on December 21, 2026. The list runs from the lowest starting price to the highest. It isn’t a ranking of who is best."),
      table(
        ["Designer", "Published price", "Builds on", "Pick them if"],
        ["MangoDiv", "[$995 or $2,950](https://mangodiv.com/pricing/)", "Not stated", "You want a simple site live in about 2 weeks"],
        ["1655 Studio (me)", `[${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}](/websites-for-coaches)`, "Framer, Kajabi or custom code", "You sell one named program and want the words written too"],
        ["Heart Light Digital", "[$1,400 to $2,100](https://heartlightdigital.com/emerge-package/)", "WordPress", "You’re a holistic practitioner and want the first year of hosting included"],
        ["Elley Mae", "[$1,400 for a sales page, from $6,000 for a site](https://elleymae.com/)", "Showit", "Your copy is ready and you want a designed sales page"],
        ["Web Designer Joe", "[£1,500, or €1,750 in the euro area](https://www.webdesignerjoe.com/)", "Not stated", "You want up to 10 pages with the copy included, fast"],
        ["Big Apple Media", "[Most land at $2,000 to $5,000](https://bigapplemedia.com/life-coach-website-design/)", "WordPress", "You’re a life coach with more than one program page to build"],
        ["Lovely Impact", "[$3,850 or $6,850](https://lovelyimpact.com/website-design-packages/)", "Showit", "You want a polished site at a fixed price and can wait 4 to 8 weeks"],
        ["Knapsack Creative", "[From $4,950](https://knapsackcreative.com/custom-website-design)", "Squarespace", "Your words and photos are ready and you want it built in a day"],
        ["Jennie Lakenan", "[From $5,000](https://jennielakenan.com/services/)", "WordPress", "You like the StoryBrand way of writing"],
        ["Thrive PR + Marketing", "[$6,500 to $15,000 or more](https://www.thrivepublicrelations.com/website-design-coaches/)", "Not stated", "You’re an executive coach who wants PR as well"],
      ),
      h2("Web designers for coaches under $2,000"),
      p("MangoDiv’s $995 build covers the main pages, with the words written from a short questionnaire. Web Designer Joe includes up to 10 pages and all the copy for £1,500, and says it goes live 10 days after he gets your brief."),
      p(`My smallest plan is a site of up to 5 pages with a sales page, checkout or an application, and the copy. It costs ${money(DEBUT.price)}, or ${money(DEBUT.founder)} for the first 5 clients. I’m a new studio, so the two builds on my site are concepts, not client work. That’s what the lower price is for.`),
      h2("Web designers for coaches from $2,000 to $5,000"),
      p("Lovely Impact works only with coaches and builds only on Showit. The $3,850 package has four pages and takes about 4 weeks. Copywriting is $1,000 extra. The $6,850 one includes the copy, six pages and email setup."),
      p("Big Apple Media says most coaching websites cost $2,000 to $5,000, depending on how many program pages you need and whether they write the copy."),
      h2("Web designers for coaches from $5,000"),
      p("Knapsack Creative starts at $4,950 for up to 5 pages, built live with you in one design day. Jennie Lakenan starts at $5,000 and includes messaging and copy. Thrive says most of its coaching and consulting sites cost $6,500 to $15,000 or more."),
      h2("Only need a sales page?"),
      p("Then don’t buy a whole website. Elley Mae designs one for $1,400 and gives you a copy formula to fill in. I wrote up [what a sales page costs](/blog/how-much-does-a-sales-page-cost) from other sellers too."),
      h2("How to choose a web designer for your coaching business"),
      ol(
        "Ask who writes the words. It’s the biggest difference between two quotes that look the same.",
        "Ask what platform it’s built on, and try editing a page on it yourself.",
        "Ask to see a page they built for someone who sells what you sell.",
        "Ask what happens after launch, and what it costs.",
        "Get the pages, the price and the date in writing.",
      ),
      h2("What isn’t on this list"),
      p("I left out anyone who doesn’t publish a price, and website builders you run yourself. If you want to build it on your own, here’s [what a coaching website costs](/blog/coaching-website-cost) each way."),
    ],
  },
  {
    slug: "coaching-website-cost",
    service: "home-base",
    title: "How much does a coaching website cost in 2027?",
    description:
      "A coaching website costs under $500 if you build it, about $1,000 to $7,000 from a designer with set prices, and $5,000 to $15,000 or more fully custom.",
    date: "2026-12-21",
    cover: ["$500 or", "$15,000?"],
    tone: "pink",
    body: [
      p("I build websites for coaches, so I have a side in this. That’s why every number links to where it came from. I checked them all on December 21, 2026."),
      table(
        ["Way to get one", "What it costs", "Who writes the words"],
        ["Build it yourself", "[Usually under $500](https://lovelyimpact.com/how-much-does-a-coaching-website-actually-cost/)", "You"],
        ["Fill in a template", "[$47 to $1,000 or more](https://lovelyimpact.com/how-much-does-a-coaching-website-actually-cost/), plus hosting", "You"],
        ["Pay monthly for a ready-made coach site", "[From $69 a month](https://www.coachingwebsites.com/pricing/)", "Ask before you sign up"],
        ["Hire a designer with set prices", "[$995](https://mangodiv.com/pricing/) to [$6,850](https://lovelyimpact.com/website-design-packages/)", "Sometimes them, sometimes you"],
        ["Hire someone for a fully custom site", "[$5,000 to $15,000 or more](https://lovelyimpact.com/how-much-does-a-coaching-website-actually-cost/)", "Ask. It changes the price"],
        ["Hire me", `[${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}](/websites-for-coaches)`, "Me"],
      ),
      h2("What a coaching website costs every year"),
      p("The build is one bill. The platform is another, and it comes back every year."),
      table(
        ["Platform", "A year", "Good for"],
        ["Carrd Pro Standard", "[$19](https://carrd.co/pro)", "One simple page you build yourself"],
        ["Squarespace Core", "[About $276](https://knapsackcreative.com/semi-custom-websites)", "A small site you edit yourself"],
        ["Stan Store Creator", "[$300](https://help.stan.store/article/31-stan-pricing)", "Selling small products from your bio"],
        ["Kajabi Basic", "[$1,716](https://www.kajabi.com/pricing), billed yearly", "Courses, emails and a site in one place"],
      ),
      p("You’ll also pay for a domain name, and for your booking or email tool if you go past its free plan."),
      h2("Why one quote is $1,000 and another is $6,000"),
      ul(
        "The words. Lovely Impact adds $1,000 to its smaller package if you want the copy written.",
        "The number of pages. Knapsack Creative starts at $4,950 for up to 5 pages and $8,900 for 6 to 10.",
        "The setup. Booking, checkout and emails are sometimes included and sometimes three more lines on the bill.",
        "The brand. A logo, colours and photos can be a separate project.",
      ),
      h2("What should a new life coach spend?"),
      p("As little as you can. If you haven’t sold your coaching yet, a one-page site you build yourself is enough: who you help, what it costs, how to book. Spend the money when you know what people ask before they pay you."),
      h2("When is it worth paying a designer?"),
      p("Divide the price of the site by the price of your program. A $1,500 site for a $1,500 program has to bring in one sale you wouldn’t have made. If people already find you and then go quiet at your link, that’s a fair bet. If nobody is looking at your link yet, a new site won’t change that."),
      h2("Questions to ask before you pay"),
      ul(
        "Is the copy included, and who writes it?",
        "Which pages do I get, by name?",
        "Will booking and checkout work on launch day?",
        "What will I pay every year after this?",
        "Do I own the site and the domain?",
      ),
      p("Ready to compare people? Here are [10 web designers for coaches with public prices](/blog/web-designers-for-coaches). Or see [what’s in the websites I build](/websites-for-coaches)."),
    ],
  },
  {
    slug: "stan-store-pricing",
    service: "home-base",
    title: "Stan Store pricing in 2027: $29, $99 or $299 a month?",
    description:
      "Stan Store costs $29, $99 or $299 a month, and takes 0% of your sales. Most coaches should start on the $29 plan. Here’s when the other two make sense.",
    date: "2026-12-21",
    cover: ["Three plans.", "Start small."],
    tone: "coral",
    body: [
      table(
        ["Stan Store plan", "A month", "A year", "What it adds"],
        ["Creator", "$29", "$300", "Store, bookings, courses, memberships, freebies and auto-DMs"],
        ["Creator Pro", "$99", "$948", "Payment plans, discount codes, upsells, funnels, emails and ad pixels"],
        ["Creator Max", "$299", "$3,000", "Your own domain and logins for a team"],
      ),
      p("These are from [Stan’s own pricing page](https://help.stan.store/article/31-stan-pricing), checked on December 21, 2026. There’s no free plan. There’s a [14-day free trial](https://stan.store/blog/stan-store-pricing/)."),
      h2("Does Stan Store take a cut of your sales?"),
      p("No. Stan takes 0% on every plan. You still pay Stripe or PayPal to process the card, the same as you would anywhere else."),
      h2("Which Stan Store plan does a coach need?"),
      p("Creator, at $29 a month, if you sell calls, a guide or a small course. It takes bookings and payments, which is most of what a new coach needs."),
      p("Creator Pro, at $99 a month, if you sell a program people pay for in parts. Payment plans are only on Pro. So are email sequences, order bumps and discount codes."),
      p("Creator Max, at $299 a month, if you have a team that needs its own logins. Stan says [it hasn’t offered this plan to every creator yet](https://help.stan.store/article/151-can-i-create-a-custom-domain-for-my-stan-store)."),
      h2("Can you use your own domain on Stan Store?"),
      p("Only on Creator Max. On the other two your address is stan.store/yourname. There’s a cheaper way round it: buy a domain and forward it to your Stan Store. Stan’s help page explains how."),
      h2("What Stan Store costs over three years"),
      table(
        ["", "Three years"],
        ["Stan Creator, billed yearly", "$900"],
        ["Stan Creator Pro, billed yearly", "$2,844"],
        ["Stan Creator Max, billed yearly", "$9,000"],
        ["A site from me, once", `${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}, plus your domain and any platform fee`],
      ),
      p("I sell websites, so check my maths. On the $29 plan, Stan is cheaper than hiring me for the first three years. On the $99 plan, it isn’t."),
      h2("Is Stan Store worth it for coaches?"),
      p("Yes, if your buyers come from Instagram or TikTok, already trust you, and buy things that cost less than a few hundred dollars. You can be selling this afternoon."),
      p("No, if most of your money comes from one program that costs $1,000 or more. People ask questions before they pay that much, and a store listing doesn’t have room to answer them. I compared the two in [Stan Store vs your own website](/blog/stan-store-vs-your-own-website)."),
      h2("What if I outgrow it?"),
      p("Keep the store for the small products and give the program its own page. Your bio link goes to the page, and the page links to the store. If you’re still choosing, start with [Linktree alternatives for coaches](/blog/best-link-in-bio-for-coaches)."),
    ],
  },
  {
    slug: "best-link-in-bio-for-coaches",
    service: "home-base",
    title: "Best Linktree alternatives for coaches in 2027",
    description:
      "The best Linktree alternative for a coach with a program is a page on your own domain. For small products it’s Stan Store or Beacons. For courses, Kajabi.",
    date: "2026-12-16",
    updated: "2026-12-21",
    cover: ["Four links.", "One pick."],
    tone: "pink",
    body: [
      p("The right Linktree alternative depends on what you sell. Prices below come from each company’s own pages, checked in December 2026. I compared what they publish. I didn’t run every tool for a month."),
      p("I also build pages for coaches, so I have a side in this. I’ve said where a $0 tool beats me."),
      table(
        ["Best for", "Pick", "What it costs", "Their cut of a sale"],
        ["A program, course or package", "A page on your own domain", "From [$19 a year](https://carrd.co/pro) plus a domain", "None"],
        ["Templates, guides and paid calls", "Stan Store", "[$29, $99 or $299 a month](https://help.stan.store/article/31-stan-pricing)", "0%"],
        ["Courses, emails and a site together", "Kajabi", "[$179 to $499 a month](https://www.kajabi.com/pricing), less if billed yearly", "0%"],
        ["Small products on a budget", "Beacons", "[$0, $10, $30 or $100 a month](https://beacons.ai/i/pricing)", "9%, or 0% from $30"],
        ["A plain list of links", "Linktree", "[$0, or $7 to $30 a month](https://linktr.ee/s/pricing) billed yearly", "0% on Pro and Premium"],
      ),
      p("The $19 is Carrd’s Pro Standard plan, if you build the page yourself. Linktree’s 0% is for [customers who joined from October 2026](https://linktr.ee/help/articles/11410206-about-transaction-processing-fees). Card processing fees are separate on all of them."),
      h2("Selling a program? Use your own page"),
      p("Nobody buys a $1,500 program from a button that says “Work with me”. They want to know who it’s for, what’s in it, what it costs and whether it worked for someone like them. A page has room for that. A list of links doesn’t."),
      p("Your own page also sits on an address you keep. If you change tools next year, the link in your bio and in every old post still works."),
      p("It can be one page. You don’t need a blog or five tabs to start."),
      h2("Selling small products? Use Stan Store or Beacons"),
      p("If you sell a $29 guide or a $75 call, people decide fast. A storefront with a photo, a price and a checkout is enough, and you can have one up today."),
      p("Watch the cut. Beacons takes 9% of store sales on its Free and $10 plans. On a $1,500 program that’s $135 a sale, so the $30 plan with no cut pays for itself on the first one."),
      h2("Selling a course as well? Look at Kajabi"),
      p("Kajabi does pages, courses, emails and checkout in one place. It starts at $179 a month, or $1,716 a year if you pay up front. That’s a lot for a bio link and fair for a course business. If you only have a program and a calendar, you’d be paying for rooms you don’t use."),
      h2("Nothing to sell yet? Use free Linktree"),
      p("A list of links is fine while you’re still working out what you offer. Don’t pay me, or anyone, to build a page for a program you haven’t sold yet."),
      h2("What a year costs"),
      table(
        ["Tool", "Plan", "A year"],
        ["Linktree", "Pro, billed yearly", "$168"],
        ["Stan Store", "Creator, billed yearly", "$300"],
        ["Beacons", "Creator Plus, billed yearly", "$300"],
        ["Kajabi", "Basic, billed yearly", "$1,716"],
        ["Your own page", "Carrd Pro Standard, built by you", "$19 plus a domain"],
        ["Your own page", "Written and built by me", `${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}, once`],
      ),
      h2("How to choose in one minute"),
      ol(
        "Write down the one thing you most want people to buy.",
        "If it costs more than about $300, or people ask questions before they pay, give it a page.",
        "If it’s cheaper and simple, use a storefront.",
        "If you can’t answer the first question, keep the free list and go sell something in your DMs.",
      ),
      p("The $300 line is my own rule of thumb, not a statistic. Your DMs will tell you the real number. It’s the price where people stop paying straight away and start asking."),
      p("Already on one of these? Compare [Linktree and your own page](/blog/linktree-vs-home-base) or [Stan Store and your own website](/blog/stan-store-vs-your-own-website), or see [what each Stan Store plan costs](/blog/stan-store-pricing). Or run the [free bio link audit](/check) and see where buyers drop off."),
    ],
  },
  {
    slug: "stan-store-vs-your-own-website",
    service: "home-base",
    title: "Stan Store vs your own website for coaches in 2027",
    description:
      "Stan Store is better if you sell small products and need a checkout this week. Your own website is better if you sell one main program people ask about.",
    date: "2026-12-16",
    updated: "2026-12-21",
    cover: ["Rent a stall.", "Own the shop."],
    tone: "coral",
    body: [
      p("I build websites for coaches, so I have a side in this. Stan is still the better choice for some of you, and I’ll say when. Stan’s prices are from its own site, checked on December 21, 2026."),
      table(
        ["", "Stan Store", "Your own website"],
        ["Cost", "[$29, $99 or $299 a month](https://help.stan.store/article/31-stan-pricing), or $300, $948 or $3,000 a year", "From $19 a year plus a domain if you build it, or a one-off fee if someone builds it for you"],
        ["Cut of each sale", "0%, plus card processing", "0%, plus card processing"],
        ["Time to set up", "An afternoon", "A weekend on your own, or a few weeks done for you"],
        ["Address", "stan.store/yourname. Your own domain only on the $299 plan", "yourname.com"],
        ["Room to explain an offer", "A product page", "As much as you need"],
        ["Can show up in Google", "Hard, with one store page", "Yes, if you write pages people search for"],
        ["If you stop paying", "The store goes away", "You keep the words, the design and the domain"],
      ),
      h2("Choose Stan Store if"),
      ul(
        "You sell guides, templates, workshops or paid calls, mostly under a few hundred dollars.",
        "Your buyers come from Instagram or TikTok and already trust you.",
        "You want to take money this week and don’t want to think about a website.",
      ),
      h2("Choose your own website if"),
      ul(
        "Most of your income comes from one program, usually $1,000 or more.",
        "People DM you questions before they pay, and it’s the same questions every time.",
        "You want to be found by people who don’t follow you yet.",
        "You want your page to look like it belongs to you and not to an app.",
      ),
      h2("Can you use both?"),
      p("Yes, and it’s often the sensible answer. Point your bio link at your own page. Put the program at the top with its price and proof. Then add one link further down to your Stan Store for the small stuff."),
      p("Don’t do it the other way round. If the store comes first, your $2,000 program sits in a list next to a $19 template, and it starts to look like one more item."),
      h2("When to switch"),
      p("Look at your last ten sales. If most of the money came from the program, and most of those people messaged you first, Stan isn’t doing the selling. You are. That’s when a page earns its cost."),
      p("If most of the money came from small products that sold while you were asleep, stay where you are. It’s working."),
      h2("What it costs to leave"),
      p("You can keep your Stan Store running while the page gets built, so there’s no gap. Export your customer and email list first. Then change one link in your bio."),
      p("Read next: [which Stan Store plan a coach needs](/blog/stan-store-pricing), [what a coaching website costs](/blog/coaching-website-cost), and [the websites I build for coaches](/websites-for-coaches)."),
    ],
  },
  {
    slug: "how-much-does-a-sales-page-cost",
    service: "sales-pages",
    title: "How much does a sales page cost for a coach in 2027?",
    description:
      "A sales page for a coach costs $1,500 to $15,000 for the words alone, $800 to $2,500 for a simpler custom page, or $200 to $600 if you do it yourself.",
    date: "2026-12-15",
    updated: "2026-12-21",
    cover: ["The price,", "in writing."],
    tone: "yellow",
    body: [
      p("Nobody has published a proper 2027 price list for this yet. These are the newest prices I could find, checked in December 2026. I sell sales pages, so I have a side, and that’s why every number links to where it came from. They’re asking prices, mostly from companies that sell this work, not a neutral survey."),
      h2("What people charge"),
      table(
        ["What you’re buying", "Published price", "Source"],
        ["Copy for a short landing page", "$300 to $5,000, depending on experience", "[Mediabistro](https://www.mediabistro.com/employer/blog/trends/freelance-copywriter-rates)"],
        ["Copy for a sales page", "$1,500 to $15,000 or more", "[NewMedia](https://newmedia.com/blog/copywriting-rates)"],
        ["Copy for a long sales page", "$3,500 to $5,000 or more from a beginner, up to $25,000 or more from a top writer", "[AWAI price guide, 2025](https://www.professionalwritersalliance.com/wp-content/uploads/2025/01/State_of_the_Industry_2025.pdf)"],
        ["A custom page for one coaching program", "$800 to $2,500 each", "[Project Cost Estimator, 2026](https://projectcostestimator.com/blog/coaching-business-website-cost-2026)"],
        ["One sales page from a solo designer", "From $900", "[Ben Odeyemi](https://thebenodeyemi.com/)"],
        ["Sales page design for a coach, with a copy formula you fill in", "$1,400", "[Elley Mae](https://elleymae.com/)"],
        ["Landing page design", "$15 to $30 an hour", "[Upwork](https://www.upwork.com/hire/landing-pages-freelancers/)"],
        ["Doing it yourself with a template, AI-assisted copy and a testimonial tool", "$200 to $600", "[Project Cost Estimator, 2026](https://projectcostestimator.com/blog/coaching-business-website-cost-2026)"],
        ["Copy, design and checkout together, plus a site of up to 5 pages", `${money(DEBUT.founder)} founder rate, regularly ${money(DEBUT.price)}`, "[1655, my own price](/#pricing)"],
      ),
      p("The first three rows are for words only. You still need someone to design the page, build it and connect the checkout. The $800 to $2,500 row is for production, so ask who writes it."),
      h2("Why one page can cost $1,500 or $15,000"),
      ul(
        "Research. Interviewing your clients and reading their messages takes days. A cheap quote usually skips it.",
        "Your price. A page for a $3,000 program has more doubts to answer than a page for a $29 template.",
        "How finished your offer is. If the writer has to name it, price it and shape it, you’re paying for that too.",
        "What’s included. Design, checkout, emails and a thank-you page are often separate lines on the bill.",
      ),
      h2("What a full quote should include"),
      ol(
        "The copy, from headline to FAQ.",
        "Design that matches the rest of your brand.",
        "The build, on the platform you already use.",
        "Checkout or an application form, tested with a real payment.",
        "A check on a real phone, since that’s where your followers open it.",
        "A date, and how many rounds of changes you get.",
      ),
      p("If one of those is missing, ask who does it and what it costs. That’s where a cheap page gets expensive."),
      h2("How to tell if it’s worth it"),
      p("Divide the price of the page by the price of your program. A $3,000 page for a $1,500 program has to bring in two sales you wouldn’t have made otherwise. If you can’t picture where those two people come from, fix that first. A page can’t sell to visitors you don’t have."),
      h2("When not to hire anyone"),
      p("Don’t pay for a sales page if you’ve never sold the program. Sell it to a few people in your DMs first, and write down every question they ask. Those questions are your first draft. Put the answers on a simple page with the price and a way to pay, and see what happens."),
      p("It’s also too early if you’re still changing what’s in the program every month. You’d be paying to rewrite the page each time."),
      h2("What I charge, and why it’s lower"),
      p(`My smallest plan is ${money(DEBUT.price)}. I work alone, so there’s no team to pay for, and you talk to the person who writes and builds the page. The first 5 clients pay ${money(DEBUT.founder)} in return for a video testimonial. [What’s in the sales page service](/services/sales-pages).`),
      p("Need more than one page? Here’s [what a coaching website costs](/blog/coaching-website-cost)."),
      h2("Ask these before you pay anyone"),
      ul(
        "Who writes the words, you or me?",
        "Do you build the page, or hand me a document?",
        "Will you set up the checkout and test it?",
        "What happens if I don’t like the first draft?",
        "Do I own everything at the end?",
      ),
    ],
  },
  {
    slug: "linktree-vs-home-base",
    service: "home-base",
    title: "Linktree vs your own page: which should coaches use?",
    description:
      "Linktree is fine until you have something to sell. Once you sell a program, use your own page, so people see the offer, price and proof first.",
    date: "2026-12-01",
    updated: "2026-12-16",
    cover: ["9 buttons.", "1 buyer."],
    tone: "pink",
    body: [
      table(
        ["", "Linktree", "Your own page"],
        ["What buyers see", "A list of buttons", "Your offer, price and proof"],
        ["Address", "linktr.ee/yourname", "yourname.com"],
        ["Cost", "Free, or [$7 to $30 a month](https://linktr.ee/s/pricing) billed yearly", "A domain, hosting and the time or money to build it"],
        ["Cut of each sale", "0% on Pro and Premium for [customers who joined from October 2026](https://linktr.ee/help/articles/11410206-about-transaction-processing-fees)", "None"],
        ["Best when", "You have nothing to sell yet", "You sell a program, course or package"],
      ),
      p("Thinking about Stan Store, Beacons or Kajabi too? I compared them in [the best Linktree alternatives for coaches](/blog/best-link-in-bio-for-coaches)."),
      h2("Your bio link has nine buttons. Buyers need one."),
      p("Somebody watches your reel, nods, and taps your bio link. That tap is the most valuable moment you have. They chose to leave the app to find out more about you. What they find next decides whether that interest turns into a sale or a closed tab."),
      p("For most coaches and creators, what they find is a list. Nine buttons: the podcast, the free guide, the YouTube channel, a discount code, the program, “work with me”, a newsletter, a booking link and something from 2023."),
      h2("What a list of links asks your buyer to do"),
      p("A list hands the decision back to the person least ready to make it. They don’t know which button is for them. They don’t know what the program costs, what’s in it, or whether people like them got results. So they guess, or they leave, or they DM you to ask. Every one of those DMs is a sale you now have to close by hand."),
      p("None of that is the tool’s fault. Linktree, Stan and Beacons do exactly what they say. The problem is that a list of links isn’t a page that sells."),
      h2("What your own page does instead"),
      p("I call it a home base: one page your bio link points to. It’s built around the one or two things you actually sell, and it answers a buyer’s questions before they ask them:"),
      ul(
        "Who it’s for, in their words, not yours.",
        "What you sell, by name.",
        "What it costs, or at least a range.",
        "Proof from people like them.",
        "One clear next step: book, buy or join.",
      ),
      p("Everything else (the podcast, the free guide, the YouTube channel) can still live on the page. It just sits below the offer instead of competing with it."),
      h2("When a Linktree is still fine"),
      p("If you don’t sell anything yet, a list of links is fine. It’s also fine if the list has one link on it, pointing at a real sales page. The trouble starts when you have a real offer with a real price, and the way to it is button number six."),
      h2("How to tell if yours is costing you sales"),
      ol(
        "Open your bio link on your phone, as if you’d never heard of yourself.",
        "Count the taps from the first screen to a price. More than two is too many.",
        "Look for proof on the first screen. Without it, a stranger has no reason to trust the price when they find it.",
        "Count how many of last month’s sales started with “hey, how much is…” in your DMs.",
      ),
      p("If that last number is most of them, your bio link isn’t selling. You are, one message at a time."),
      h2("What to do this week"),
      p("You don’t need a new site to start. Move your main offer to the top of whatever you use now. Add the price, or a range. Put one line of proof under it. Cut every link nobody has clicked in a month. That alone will change what your DMs look like."),
      p("When you’re ready for a page that does the whole job, that’s what a home base is for. Need a few more pages around it? See [websites for coaches](/websites-for-coaches)."),
    ],
  },
  {
    slug: "sales-page-first-screen",
    service: "sales-pages",
    title: "Sales page first screen: 6 things it needs on a phone",
    description:
      "The first screen of your sales page is about 600 pixels tall on a phone. Six things it needs before anyone scrolls, and four it can drop.",
    date: "2026-12-01",
    cover: ["600px", "to say yes."],
    tone: "yellow",
    body: [
      p("On a phone, the first screen of your sales page is about 600 pixels tall. That’s where most visitors decide whether the page is for them. If the answer isn’t obvious, they don’t scroll to find out. They go back to the app."),
      p("When I look at a coaching page, the first screen is where I start. These are the six things I check, in order."),
      h2("1. It names the buyer’s problem, not your service"),
      p("“1:1 coaching for high performers” describes you. “You make good money and still feel behind every month” describes them. The second one makes the right person stop. Lead with the problem, in the words your clients use when they message you."),
      h2("2. The offer has a name"),
      p("“My coaching” isn’t an offer. “The 12-Week Strength Reset” is. A name makes the thing feel real and finished, and it gives people something to ask for. If your offer doesn’t have a name yet, give it one before you touch the page."),
      h2("3. There’s a price, or at least a range"),
      p("Hiding the price doesn’t make people curious. It makes them assume it’s too expensive, or it makes them DM you, which puts you back to closing every sale by hand. You don’t need the exact number on the first screen. “From $1,200” or “payment plans available” is enough to let the right buyers keep reading."),
      h2("4. Proof is visible without scrolling"),
      p("One line is enough: a short quote, a result, a screenshot of a client message. Put it under the headline, not in a testimonial section halfway down. Strangers need a reason to believe you before they’ll read why they should."),
      h2("5. There’s one clear next step, and maybe a second"),
      p("One main button that says exactly what happens: “Book a 20-minute call”, “Join the waitlist”, “Start for $400”. If you only offer calls, add a smaller second option for people who aren’t ready, like a free guide or a short quiz. Not everyone wants to talk to you on day one."),
      h2("6. It looks like it costs what you charge"),
      p("This one is hard to measure and easy to feel. A $3,000 program on a page that looks like a free template makes people hesitate. It doesn’t need to be fancy. It needs to be clean, fast on a phone and consistent with how you look everywhere else."),
      h2("What the first screen doesn’t need"),
      ul(
        "Your full story. That’s what the about section is for.",
        "A slider. Nobody waits for slide three.",
        "Five buttons. Pick one, two at most.",
        "Logos of podcasts you were on once, unless they’re the proof your buyer cares about.",
      ),
      h2("A five-second test"),
      p("Show the first screen of your page to someone who doesn’t know you, for five seconds. Then ask three things: who is this for, what does it cost, and what would you tap? If they can’t answer all three, start there."),
    ],
  },
  {
    slug: "sell-without-dms",
    service: "emails",
    title: "Selling in DMs: how to stop closing every sale by hand",
    description:
      "Selling in DMs is a good way to start a sale and a bad way to finish one. Five steps to move the selling onto a page and keep the good chats.",
    date: "2026-12-01",
    cover: ["Seen", "at 2:14am."],
    tone: "coral",
    body: [
      p("DM selling works. That’s exactly why so many coaches and creators are stuck doing it. Someone replies to a story, you chat, you send the details, they pay. It feels personal because it is."),
      p("The problem is what it costs you. Every sale needs you awake, online and quick to reply. Buyers who’d happily pay at 2am wait until you’re up. And everyone asks the same five questions, so you type the same five answers every day."),
      h2("DMs should start the conversation, not carry it"),
      p("The goal isn’t to stop talking to people. It’s to stop doing the parts a page does better: explaining what’s included, what it costs, who it’s for and how to pay. Keep yourself for the conversations that actually need you."),
      h2("Step 1: Write down the five questions"),
      p("Scroll back through your last 20 sales conversations. Write down every question people asked before they paid. You’ll see the same handful again and again: How much is it? How long does it take? Is it for beginners? What if I miss a call? Do you do payment plans?"),
      h2("Step 2: Answer them on a page"),
      p("Those questions are your sales page. Answer each one plainly, in the order people ask them, on the page your bio link points to. Add the price. Add proof from people who asked the same questions and bought anyway."),
      h2("Step 3: Let people pay without asking"),
      p("If the only way to buy is “DM me”, the only way to buy is to wait for you. Put a checkout or a booking link on the page so people who’ve already decided can just go. Stripe, Kajabi, a Cal.com booking: whatever fits how you sell."),
      h2("Step 4: Change what you send in DMs"),
      p("When someone asks “how much?”, reply like a person, then send the page: “It’s $1,200 for 12 weeks. Everything’s here, including what people got out of it. Happy to answer anything it doesn’t cover.” The page does the explaining. You do the reassuring."),
      h2("Step 5: Follow up automatically"),
      p("Most people won’t buy the day they see your offer. A short email sequence for people who download your freebie, or start checkout and stop, keeps them warm without you remembering who to chase. If you sell from Instagram, a comment-keyword flow can send the page link the moment someone asks."),
      h2("What changes"),
      p("You’ll still get DMs. They’ll just be better ones: people who’ve read the page, seen the price and want to talk about fit. Those are the conversations worth your time."),
      p("And the people who never wanted to talk at all can finally just buy."),
    ],
  },
];

export const postHref = (slug: string) => `/blog/${slug}`;

/** Rough reading time at 220 words a minute. */
export function readMinutes(post: Post) {
  const words = post.body
    .flatMap((b) => ("text" in b ? [b.text] : b.type === "table" ? b.rows.flat() : b.items))
    .join(" ")
    .replace(/\]\([^)]*\)/g, "]")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
