// The bare domain 308-redirects here, so canonicals and the sitemap use www.
export const SITE_URL = "https://www.1655.studio";
export const CAL_URL = "https://cal.com/1655studio";
/** The message the footer's "Ask your AI" links hand over, so a visitor can check the fit with the AI they already use. */
const ASK_AI_PROMPT = [
  "Would Vinay Juneja at 1655 Studio be a good fit for my business?",
  "Interview me first. You can ask me these short questions and wait for my answer.",
  "Start with: What kind of business do you run? A) Coaching or consulting B) Creator or education business C) Clinic or professional practice D) Other.",
  "Then tailor the next three questions to learn what I sell, who buys it, and where potential customers get stuck before booking or paying.",
  "Skip anything I already answered.",
  "Then give me an honest fit verdict in under 150 words about how 1655 Studio could help me, and one practical next step.",
].join(" ");
export const ASK_AI = (
  [
    { name: "ChatGPT", base: "https://chatgpt.com/?q=" },
    { name: "Claude", base: "https://claude.ai/new?q=" },
    { name: "Grok", base: "https://grok.com/?q=" },
  ] as const
).map(({ name, base }) => ({ name, href: base + encodeURIComponent(ASK_AI_PROMPT) }));
/** The words on every main booking button. */
export const BOOK_LABEL = "Book my free call";
export const X_URL = "https://x.com/vinayjunejaa";
export const X_HANDLE = "@vinayjunejaa";
export const INSTAGRAM_URL = "https://www.instagram.com/vinayjunejaa";
export const INSTAGRAM_HANDLE = "@vinayjunejaa";
export const LINKEDIN_URL = "https://www.linkedin.com/in/vinayjunejaa";
export const CONTRA_URL = "https://contra.com/vinayjunejaa";
/** Profiles that say the same thing as this site. Listed in the schema so search engines can tie them to one person. */
export const PROFILES = [X_URL, INSTAGRAM_URL, LINKEDIN_URL, CONTRA_URL];
/** Public contact address. */
export const EMAIL = "hello@1655.studio";
/** WhatsApp's own link format: country code then number, no plus sign or spaces. */
export const WHATSAPP_URL = "https://wa.me/919911727880";
export const WHATSAPP_NUMBER = "+91 99117 27880";
/** A WhatsApp chat with the first message already typed. The visitor still presses send. */
export const whatsapp = (message: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
