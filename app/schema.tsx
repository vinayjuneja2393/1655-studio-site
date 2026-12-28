import type { Post } from "./blog-data";
import { GUIDES_CHECKED, guideHref, type Guide } from "./guides-data";
import type { Industry } from "./industries-data";
import { FAQ } from "./faq";
import { addonPrice, CARE, EXACT_NOTE, FIRST_NOTE, PLANS, SPRINT, planText, type Plan } from "./home-data";
import { CAL_URL, EMAIL, PROFILES, SITE_URL, WHATSAPP_URL } from "./links";
import { cardUrl } from "./meta";
import { SERVICES, type Service } from "./services-data";
import { TOOLS_PAGE, type Tool } from "./tools-data";

const STUDIO_ID = `${SITE_URL}/#studio`;
const PERSON_ID = `${SITE_URL}/#vinay`;

/** A plan's price is a starting point, so it goes out as a minimum, never as a fixed price. */
const startingPrice = (p: Plan) => ({ "@type": "PriceSpecification", minPrice: p.price, priceCurrency: "USD" });

/** Who 1655 is, in the form search and answer engines read: one graph, linked by @id. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": STUDIO_ID,
      name: "1655 Studio",
      alternateName: "1655",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/opengraph-image`,
      description:
        "1655 Studio writes and builds sales pages and websites for creators, coaches and consultants who already sell a named offer. It writes the offer, designs and builds the page a bio link points to (the “home base”), and sets up checkout and email follow-up.",
      // Searching the name brings up homes at 1655 street addresses, so say plainly what this is.
      disambiguatingDescription:
        "A one-person web design and copywriting studio at 1655.studio, run by Vinay Juneja. It isn’t a building, an apartment or a street address.",
      slogan: "Websites for people who sell what they already know.",
      email: EMAIL,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: EMAIL, url: WHATSAPP_URL },
      founder: { "@id": PERSON_ID },
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      areaServed: "Worldwide",
      knowsAbout: [
        "Offer copywriting",
        "Website design",
        "Framer",
        "Sales pages",
        "Sales page copywriting",
        "Websites for coaches",
        "Stripe checkout",
        "Email marketing",
        "Kajabi",
        "Skool",
        "Creator businesses",
        "Coaching businesses",
      ],
      potentialAction: { "@type": "ReserveAction", name: "Book a call", target: CAL_URL },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Plans and services",
        itemListElement: [
          ...PLANS.map((p) => ({
            "@type": "Offer",
            name: p.name,
            priceSpecification: startingPrice(p),
            url: `${SITE_URL}/#pricing`,
            description: `${planText(p)} ${FIRST_NOTE} ${EXACT_NOTE}`,
          })),
          ...PLANS.flatMap((p) =>
            p.addons.map((a) => ({
              "@type": "Offer",
              name: `${p.name} with ${a.name.toLowerCase()}`,
              priceSpecification: { "@type": "PriceSpecification", minPrice: p.price + addonPrice(a), priceCurrency: "USD" },
              url: `${SITE_URL}/#pricing`,
              description: a.what,
            })),
          ),
          {
            "@type": "Offer",
            name: CARE.name,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: CARE.price,
              priceCurrency: "USD",
              unitCode: "MON",
            },
            url: `${SITE_URL}/#pricing`,
            description: `${CARE.text} ${CARE.note}`,
          },
          {
            "@type": "Offer",
            name: SPRINT.name,
            price: SPRINT.price,
            priceCurrency: "USD",
            url: `${SITE_URL}/#sprint`,
            description: `${SPRINT.text} Live in ${SPRINT.days}. ${SPRINT.vsPlan}`,
          },
          ...SERVICES.map((sv) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: sv.name,
            url: `${SITE_URL}/services/${sv.slug}`,
            description: `${sv.lede} Includes: ${sv.includes.map((x) => x.title).join(", ")}.`,
          },
          })),
        ],
      },
      sameAs: PROFILES,
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Vinay Juneja",
      url: `${SITE_URL}/about`,
      jobTitle: "Founder",
      description: "Founder of 1655 Studio. Writes and builds sales pages and websites for creators, coaches and consultants.",
      worksFor: { "@id": STUDIO_ID },
      knowsAbout: ["Sales pages", "Sales page copywriting", "Websites for coaches", "Web design", "Framer"],
      sameAs: PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "1655 Studio",
      publisher: { "@id": STUDIO_ID },
      inLanguage: "en",
    },
  ],
};

/** Home > section > page, for the path search results show above a title. */
const trail = (section: string, path: string, name: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "1655 Studio", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: section, item: `${SITE_URL}${path}` },
    { "@type": "ListItem", position: 3, name },
  ],
});

export function serviceGraph(sv: Service) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      serviceNode(sv),
      ...(sv.faq ? [faqNode(sv.faq)] : []),
      trail("Services", "/services", sv.topic),
    ],
  };
}

function serviceNode(sv: Service) {
  return {
    "@type": "Service",
    name: sv.topic,
    alternateName: sv.name,
    image: cardUrl(sv.slug),
    description: sv.lede,
    url: `${SITE_URL}/services/${sv.slug}`,
    provider: { "@id": STUDIO_ID },
    areaServed: "Worldwide",
    audience: { "@type": "Audience", audienceType: "Creators, coaches and consultants who sell a named offer" },
    offers: sv.cost.rows.map(([name, , what, time]) => {
      const plan = PLANS.find((p) => p.name === name);
      return {
        "@type": "Offer",
        name,
        // Only the plans themselves carry a price here; add-on totals are in the main catalogue.
        ...(plan && { priceSpecification: startingPrice(plan) }),
        url: `${SITE_URL}/services/${sv.slug}`,
        description: `${what} When: ${time.toLowerCase()}.`,
      };
    }),
  };
}

/** Questions on a page, with the link markup taken out of the answers. */
const faqNode = (faq: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
  })),
});

export function postGraph(post: Post) {
  return {
    "@context": "https://schema.org",
    "@graph": [postNode(post), trail("Blog", "/blog", post.title)],
  };
}

function postNode(post: Post) {
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: cardUrl(post.slug),
    author: { "@id": PERSON_ID, "@type": "Person", name: "Vinay Juneja", url: `${SITE_URL}/about` },
    publisher: { "@id": STUDIO_ID },
    inLanguage: "en",
  };
}

export const aboutGraph = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/about`,
  mainEntity: { "@id": PERSON_ID },
};

export const faqGraph = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.replaceAll("\n\n", " ") },
  })),
};

/** A free tool: what it does, that it's free, and who made it. */
export const toolGraph = (tool: Tool) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: tool.name,
      url: `${SITE_URL}${tool.path}`,
      description: tool.seoDescription,
      image: cardUrl(tool.slug),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      publisher: { "@id": STUDIO_ID },
    },
    trail("Free tools", TOOLS_PAGE.path, tool.name),
  ],
});

/** A page for one kind of client: what it is, what it costs, and its questions. */
export const industryGraph = (x: Industry) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: x.topic,
      serviceType: "Website design and copywriting",
      image: cardUrl(x.path.slice(1)),
      description: x.lede,
      url: `${SITE_URL}${x.path}`,
      provider: { "@id": STUDIO_ID },
      areaServed: "Worldwide",
      audience: { "@type": "Audience", audienceType: x.audience },
      offers: PLANS.map((p) => ({
        "@type": "Offer",
        name: p.name,
        priceSpecification: startingPrice(p),
        url: `${SITE_URL}${x.path}`,
        description: `${p.line} ${FIRST_NOTE}`,
      })),
    },
    faqNode(x.faq),
    trail("Who I work with", "/industries", x.topic),
  ],
});

export const guideGraph = (g: Guide) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: g.title,
      description: g.description,
      datePublished: g.date,
      dateModified: GUIDES_CHECKED,
      url: `${SITE_URL}${guideHref(g.slug)}`,
      mainEntityOfPage: `${SITE_URL}${guideHref(g.slug)}`,
      image: cardUrl(g.slug),
      author: { "@id": PERSON_ID, "@type": "Person", name: "Vinay Juneja", url: `${SITE_URL}/about` },
      publisher: { "@id": STUDIO_ID },
      inLanguage: "en",
    },
    trail("Migration guides", "/guides", g.name),
  ],
});

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any string in the data from closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
