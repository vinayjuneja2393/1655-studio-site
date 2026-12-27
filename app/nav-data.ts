// Everything in the menu and the footer columns. An item without an href isn't written yet: it shows as "soon" and can't be clicked.
import { BUILD, CARE, GROW, SPRINT, from, money } from "./home-data";
import type { IconName } from "./pixel-icon";

export type NavItem = { name: string; text?: string; href?: string; icon: IconName; side?: string };

export const SERVICE_COLUMNS: { title: string; items: NavItem[] }[] = [
  {
    title: "Design",
    items: [
      { name: "Build, your website", side: from(BUILD), href: "/#build", icon: "window" },
      { name: SPRINT.name, side: money(SPRINT.price), href: "/#sprint", icon: "bolt" },
      { name: "Sales and launch pages", href: "/services/sales-pages", icon: "page" },
      { name: "Bio link pages", href: "/services/home-base", icon: "link" },
    ],
  },
  {
    title: "Development",
    items: [
      { name: "Platform setup", href: "/services/platforms", icon: "nodes" },
      { name: "App connections", href: "/#grow", icon: "plug" },
      { name: "Website migration", icon: "move" },
      { name: CARE.name, side: `${money(CARE.price)} a month`, href: "/#maintenance", icon: "wrench" },
    ],
  },
  {
    title: "Growth",
    items: [
      { name: "Grow, 4 months together", side: from(GROW), href: "/#grow", icon: "grow" },
      { name: "Emails and funnels", href: "/services/emails", icon: "mail" },
      { name: "Blogs, SEO and AEO", href: "/#build", icon: "pen" },
      { name: "Free SEO and AEO check", href: "/tools/seo-checker", icon: "search" },
    ],
  },
];

export type Industry = { id: string; name: string; art: string; text: string; long: string; needs: string[]; href?: string };

/** Who the studio works with. The home page shows all of it; the menu shows the picture, the name and the short line. */
export const INDUSTRIES: Industry[] = [
  {
    id: "coaches",
    name: "Coaches",
    art: "coaches",
    text: "Life, business, fitness and career coaches.",
    long: "People don’t buy coaching from a list of features. They buy it when they feel understood, and then they check the price.",
    needs: ["A first line that says who you help", "Your program, with a price or a range", "One button: book the call"],
    href: "/websites-for-coaches",
  },
  {
    id: "courses",
    name: "Course creators",
    art: "courses",
    text: "Courses, cohorts and memberships.",
    long: "Your course is good. The checkout, the login and the “where do I start?” email shouldn’t be the hard part.",
    needs: ["A sales page that answers the DMs", "Checkout that drops people straight in", "Kajabi, Teachable or Skool, set up"],
  },
  {
    id: "consultants",
    name: "Consultants",
    art: "consultants",
    text: "Independent experts with a method.",
    long: "Your buyers read quietly and compare. By the time they write to you, the website has already done the interview.",
    needs: ["Your method, named and explained", "Results next to the work that got them", "A way to start small"],
  },
  {
    id: "therapists",
    name: "Therapists",
    art: "therapists",
    text: "Private practices and counsellors.",
    long: "Someone is reading your site on a hard day. Calm words and an easy way to reach you matter more than clever design.",
    needs: ["Plain words about who you help", "Fees and how sessions work", "A simple, private way to get in touch"],
  },
  {
    id: "speakers",
    name: "Speakers and authors",
    art: "speakers",
    text: "Talks, books and workshops.",
    long: "An organiser has ten tabs open. Yours should have the video playing and the topics in front of them before they reach the next one.",
    needs: ["Your talk on video, near the top", "Topics an organiser can copy and paste", "A booking form that asks the right things"],
  },
];

export const RESOURCES: NavItem[] = [
  { name: "Blog", text: "What things cost, and what to do first", href: "/blog", icon: "book" },
  { name: "Free tools", text: "Check your website, SEO and platform", href: "/tools", icon: "tool" },
  { name: "Migration guides", text: "Moving house without losing your visitors", icon: "move" },
  { name: "Bio link audit", text: "Eight questions, one minute, no email", href: "/check", icon: "check" },
  { name: "Concept work", text: "Two builds to click around in", href: "/#work", icon: "frame" },
  { name: "AI Labs", text: "Browser toys I build between projects", href: "/labs", icon: "flask" },
];

export const COMPANY: NavItem[] = [
  { name: "About me", href: "/about", icon: "person" },
  { name: "How it works", href: "/#how-it-works", icon: "steps" },
  { name: "Questions", href: "/#faq", icon: "question" },
  { name: "Contact", href: "/#contact", icon: "mail" },
];
