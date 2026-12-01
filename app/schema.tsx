import { FAQ } from "./faq";
import { OUTCOMES } from "./home-data";
import { CAL_URL, EMAIL, SITE_URL, X_URL } from "./links";

const STUDIO_ID = `${SITE_URL}/#studio`;
const PERSON_ID = `${SITE_URL}/#vinay`;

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
        "System studio for creators, coaches and consultants who already sell a named offer. 1655 writes the offer, builds the home base in Framer, and sets up checkout and email follow-up.",
      slogan: "Your content sells. Your page should too.",
      email: EMAIL,
      founder: { "@id": PERSON_ID },
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      areaServed: "Worldwide",
      knowsAbout: [
        "Offer copywriting",
        "Website design",
        "Framer",
        "Sales pages",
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
        name: "What you get",
        itemListElement: OUTCOMES.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o.name, description: `${o.outcome} Includes: ${o.includes.join(", ")}.` },
        })),
      },
      sameAs: [X_URL],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Vinay Juneja",
      jobTitle: "Founder",
      description: "Founder of 1655 Studio.",
      worksFor: { "@id": STUDIO_ID },
      knowsAbout: ["Framer", "Web design", "Offer copywriting", "Conversion"],
      sameAs: [X_URL],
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

export const faqGraph = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any string in the data from closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
