import type { SiteConfig } from "@/types";

/**
 * Global brand settings. Every component reads from this file.
 *
 * TODO (not yet supplied): phone, address, city and social links. Empty values
 * are hidden on the site until they are filled in.
 */
export const siteConfig: SiteConfig = {
  name: "Resto Consultancy",
  logoLines: ["Resto", "Consultancy"],
  tagline: "Food & beverage consultants for restaurants, hotels and cloud kitchens.",
  description:
    "Resto Consultancy sets up fully functional food & beverage businesses — restaurants, hotels, banquets and cloud kitchens — from kitchen layout and menu planning to SOPs, staffing and handover.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.restoconsultancy.com",
  foundedYear: 2011,
  contact: {
    email: "restoconsultancyofficial@gmail.com",
    phone: "+91 91010 46487",
    /** Official WhatsApp for direct chat (floating button, contact, footer). */
    whatsapp: "+91 91010 46487",
    city: "",
    address: "",
    /** WhatsApp for the Restaurant Business Solutions (Buy & Sell) page. */
    businessWhatsapp: "+91 91010 46487",
  },
  // Official profiles; icons appear in the footer and contact page automatically.
  // Platforms: instagram, facebook, youtube, linkedin, whatsapp.
  socials: [
    {
      platform: "instagram",
      label: "Instagram",
      handle: "@resto_consultancy",
      href: "https://www.instagram.com/resto_consultancy/",
    },
    {
      platform: "facebook",
      label: "Facebook",
      handle: "Resto Consultancy",
      href: "https://www.facebook.com/share/1cGdiw7cG8/",
    },
    {
      platform: "whatsapp",
      label: "WhatsApp",
      handle: "+91 91010 46487",
      href: "https://wa.me/919101046487",
    },
  ],
};
