import { siteConfig } from "@/config/site";

/** The searches we want to be found for. */
export const SEO_KEYWORDS = [
  "Restaurant consultants in Kolkata",
  "Restaurant consultant Kolkata",
  "Cloud kitchen setup India",
  "Cloud kitchen consultant",
  "Hotel F&B consultancy",
  "Hotel food and beverage consultant",
  "Restaurant consultancy India",
  "Café setup consultant",
  "Restaurant kitchen design",
  "FSSAI licence consultant",
  "Restaurant SOP and staff training",
  "Resto Consultancy",
];

export const SEO_DESCRIPTION =
  "Resto Consultancy — restaurant consultants in Kolkata since 2011, with 635+ projects. Cloud kitchen setup across India, hotel F&B consultancy, kitchen design, licensing, menu, staffing and SOPs — plus 6 months of free support after launch.";

const url = siteConfig.url.replace(/\/$/, "");

/** schema.org description of the business (JSON-LD in the root layout). */
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${url}/#business`,
  name: siteConfig.name,
  url,
  logo: `${url}/apple-touch-icon.png`,
  image: `${url}/images/team/hospitality-team.jpg`,
  description: SEO_DESCRIPTION,
  slogan: "Restaurant Made Easy",
  foundingDate: String(siteConfig.foundedYear),
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone.replace(/\s/g, ""),
  areaServed: [
    { "@type": "City", name: "Kolkata" },
    { "@type": "State", name: "West Bengal" },
    { "@type": "Country", name: "India" },
  ],
  knowsAbout: [
    "Restaurant consultancy",
    "Cloud kitchen setup",
    "Hotel F&B consultancy",
    "Commercial kitchen design",
    "Menu engineering",
    "FSSAI licensing",
    "Staff training and SOPs",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "F&B consultancy services",
    itemListElement: [
      "Restaurant consultants in Kolkata",
      "Cloud kitchen setup in India",
      "Hotel F&B consultancy",
      "6 months free handholding support after launch",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  sameAs: siteConfig.socials
    .filter((social) => social.platform !== "whatsapp")
    .map((social) => social.href),
};
