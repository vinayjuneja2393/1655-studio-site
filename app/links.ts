// The bare domain 308-redirects here, so canonicals and the sitemap use www.
export const SITE_URL = "https://www.1655.studio";
export const CAL_URL = "https://cal.com/1655studio";
/** The words on every main booking button. */
export const BOOK_LABEL = "Book my free call";
export const X_URL = "https://x.com/vinayjunejaa";
export const X_HANDLE = "@vinayjunejaa";
export const INSTAGRAM_URL = "https://www.instagram.com/vinayjunejaa";
export const INSTAGRAM_HANDLE = "@vinayjunejaa";
/** Public contact address. The start-smaller form's emails (sent through Resend) also land here. */
export const EMAIL = "uxvinayj@gmail.com";

// Each lab is its own Vercel project, served at /labs/<slug> through a rewrite in next.config.ts.
export const LABS = [
  { slug: "shadra", name: "Shadra", blurb: "WebGL effects editor", origin: "https://shadra.vercel.app" },
  { slug: "strands", name: "Strands", blurb: "Line-motion playground", origin: "https://strands-jade.vercel.app" },
  { slug: "reelsmith", name: "Reelsmith", blurb: "Effects engine for reels", origin: "https://reelsmith-tau.vercel.app" },
];
