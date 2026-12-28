// The privacy policy. Every line describes something the code really does, so when a form, a tracker or an
// outside service is added, changed or removed, change it here too and move PRIVACY_UPDATED.

import { h2, p, table, ul, type Block } from "./blog-data";
import { EMAIL } from "./links";
import { PHONE_TEST } from "./scan/phone";

/** ISO date, YYYY-MM-DD. */
export const PRIVACY_UPDATED = "2026-12-28";

export const PRIVACY_LEDE =
  "What this website collects about you, who sees it and how to get it deleted. There’s no mailing list, and I don’t sell your details.";

const MAIL = `[${EMAIL}](mailto:${EMAIL})`;

export const PRIVACY: Block[] = [
  h2("The short version"),
  ul(
    "You can read the whole site without telling me who you are.",
    "If you fill in a form, book a call, email me or message me on WhatsApp, I use what you send to reply to you and work with you. Nothing else.",
    "Two tools show me how people use the site. One of them records visits, with anything you type hidden.",
    "The chat is answered by Google’s AI, so please keep private details out of it.",
    `Want your details deleted? Email ${MAIL}.`,
  ),
  h2("Who runs this site"),
  p(`1655 Studio is me, Vinay Juneja, one person working from India. I decide how your details are used. For anything on this page, write to ${MAIL}.`),
  h2("What I collect, and when"),
  table(
    ["When you", "What’s collected", "Who handles it"],
    ["Read the site", "Pages you open, the site you came from, your rough location, device and browser", "[Vercel](https://vercel.com/legal/privacy-policy), which hosts the site, and [Microsoft Clarity](https://www.microsoft.com/privacy/privacystatement)"],
    ["Send the form", "Your name, email, website, what you sell, what isn’t working and any notes", "[Resend](https://resend.com/legal/privacy-policy) delivers it to my inbox, hello@1655.studio"],
    ["Use the chat", "What you type", "[Google Gemini](https://policies.google.com/privacy)"],
    ["Use a website checker", "The link you type in", PHONE_TEST ? "My server opens that page, then forgets it. The website analyzer also sends the link to [Google](https://policies.google.com/privacy)" : "My server opens that page, then forgets it"],
    ["Book a call", "Your name, email and anything you add to the booking", "[Cal.com](https://cal.com/privacy)"],
    ["Email me", "Your address and whatever you write", "My email provider"],
    ["Message me on WhatsApp", "Your phone number, your WhatsApp name and photo, and whatever you write", "[WhatsApp](https://www.whatsapp.com/legal/privacy-policy)"],
  ),
  p("Like any website, the server also sees your IP address. The form, the chat and the website checkers use it for a short time to stop spam."),
  h2("Recordings of visits"),
  p("I use Microsoft Clarity to see where people click, scroll and get stuck. It makes heatmaps and recordings of visits. What you type in the form and the chat is hidden before it leaves your browser, so I never see it there."),
  p("Microsoft collects this data too, and can use it to improve its own products and advertising. Its [privacy statement](https://www.microsoft.com/privacy/privacystatement) explains how."),
  h2("Cookies"),
  p("Clarity uses cookies to tell that two page views came from the same visitor. In the UK, Switzerland and the European Economic Area it only sets them if you agree. This site doesn’t ask, so they stay off there. Everywhere else you can block cookies in your browser and the site works the same."),
  p("Vercel’s visitor counts don’t use cookies. The site also remembers two things on your own device: whether you picked light or dark, and your chat, which goes when you close the tab."),
  h2("The chat"),
  p("When you ask the chat something, your message and the last few before it go to Google’s Gemini AI, which writes the reply. I use Google’s free version. Google can use those messages to improve its products, and people at Google may read them. I don’t keep a copy."),
  p("If you’re in the UK, Switzerland or the European Economic Area, the chat gives you answers I wrote in advance, and nothing goes to Google’s AI."),
  h2("The free website checkers"),
  p("The [website analyzer and the SEO checker](/tools) open the page you type in, read its code and show you the results. The site you check sees a visit from my server, not from you. I don’t save the link or the results. The platform picker and the bio link audit run in your browser and don’t send me your answers, though a recording of your visit may show what you tapped."),
  ...(PHONE_TEST ? [p("The website analyzer also sends the link to Google’s PageSpeed test, which opens the page on a simulated phone. Google gets the link and nothing about you.")] : []),
  h2("The AI Labs tools"),
  p("The [Labs tools](/labs) work on your photos and videos inside your browser. Your files aren’t uploaded to me. Some tools save your settings or projects on your device, and some download fonts or other files they need from companies such as Google, which then see your IP address. Reelsmith’s image search sends your search words to [Openverse](https://openverse.org/privacy)."),
  h2("How long I keep things"),
  p("I keep form answers, emails and WhatsApp messages for as long as I need them to reply to you or work with you, plus any records the law makes me keep, such as invoices. Ask me to delete the rest and I will."),
  h2("Who else sees it"),
  p("Only the companies named on this page, or an authority if the law makes me share it. I don’t sell your details. These companies work in several countries, including the United States, so your details may be handled outside the country you live in."),
  h2("What you can ask for"),
  p(`Wherever you live, you can ask to see what I hold about you, have it corrected or deleted, get a copy, or tell me to stop using it. Email ${MAIL} and I’ll answer within 30 days.`),
  p("I use what you send me because you asked me to reply or do some work. I use visit data because I need to know whether the site works. If you’re unhappy with how I’ve handled something, tell me first, but you can also complain to your country’s data protection authority."),
  h2("Under 18s"),
  p("This site is for adults who run a business. I don’t knowingly collect details from anyone under 18."),
  h2("If this changes"),
  p("When I change what the site collects, I’ll update this page and the date at the top."),
];
