// Everything in the menu and the footer columns. An item without an href isn't written yet: it shows as "soon" and can't be clicked.
import { BUILD, CARE, GROW, SPRINT, from, money } from "./home-data";
import { EMAIL, WHATSAPP_URL } from "./links";

export type NavItem = { name: string; text?: string; href?: string; side?: string };

/** Links that leave the site open in a new tab. */
export const outside = (href?: string) => (href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export const SERVICE_COLUMNS: { title: string; items: NavItem[] }[] = [
  {
    title: "Design",
    items: [
      { name: "Build, your website", side: from(BUILD), href: "/#build" },
      { name: SPRINT.name, side: money(SPRINT.price), href: "/#sprint" },
      { name: "Sales and launch pages", href: "/services/sales-pages" },
      { name: "Bio link pages", href: "/services/home-base" },
    ],
  },
  {
    title: "Development",
    items: [
      { name: "Platform setup", href: "/services/platforms" },
      { name: "App connections", href: "/#grow" },
      { name: "Website migration" },
      { name: CARE.name, side: `${money(CARE.price)} a month`, href: "/#maintenance" },
    ],
  },
  {
    title: "Growth",
    items: [
      { name: "Grow, 4 months together", side: from(GROW), href: "/#grow" },
      { name: "Emails and funnels", href: "/services/emails" },
      { name: "Free SEO and AEO check", href: "/tools/seo-checker" },
      { name: "All services", href: "/services" },
    ],
  },
];

export const INDUSTRIES: NavItem[] = [
  { name: "Coaches", text: "Life, business, fitness and career", href: "/websites-for-coaches" },
  { name: "Course creators", text: "Courses, cohorts and memberships" },
  { name: "Consultants", text: "Independent experts with a method" },
  { name: "Therapists", text: "Private practices and counsellors" },
  { name: "Speakers and authors", text: "Talks, books and workshops" },
];

export const RESOURCES: NavItem[] = [
  { name: "Blog", text: "What things cost, and what to do first", href: "/blog" },
  { name: "Free tools", text: "Check your website, SEO and platform", href: "/tools" },
  { name: "Migration guides", text: "Moving without losing your visitors" },
  { name: "Bio link audit", text: "Eight questions, one minute, no email", href: "/check" },
  { name: "Concept work", text: "Two builds, so you can see how I think", href: "/#work" },
  { name: "AI Labs", text: "Browser toys I build between projects", href: "/labs" },
];

export const COMPANY: NavItem[] = [
  { name: "About", href: "/about" },
  { name: "How it works", href: "/services#how-it-works" },
  { name: "Questions", href: "/#faq" },
  { name: "WhatsApp me", href: WHATSAPP_URL },
  { name: "Email me", href: `mailto:${EMAIL}` },
];
