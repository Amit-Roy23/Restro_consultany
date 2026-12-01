/**
 * RESTRO Interiors & Exterior — from the client's profile PDF (Dec 2026).
 * Text lives in the messages (`biz.interiors`); here are the images, phone
 * numbers and service locations.
 */
export const interiorsContent = {
  images: {
    hero: { src: "/images/interiors-exterior/fine-dining.jpg", width: 1296, height: 680 },
    lounge: {
      src: "/images/interiors-exterior/luxury-lounge.jpg",
      width: 1440,
      height: 1440,
    },
    brand: {
      src: "/images/interiors-exterior/brand-kitchen.jpg",
      width: 586,
      height: 354,
    },
    services: [
      {
        src: "/images/interiors-exterior/commercial-kitchen.jpg",
        width: 572,
        height: 340,
      },
      { src: "/images/interiors-exterior/construction.jpg", width: 600, height: 300 },
      { src: "/images/interiors-exterior/dining-interior.jpg", width: 586, height: 256 },
      { src: "/images/interiors-exterior/layout-planning.jpg", width: 580, height: 272 },
    ],
  },
  phones: ["+91 91010 46487", "+91 92507 46218"],
  website: "www.restoconsultancy.com",
  locations: [
    "Bengaluru",
    "Delhi",
    "Punjab",
    "Uttar Pradesh",
    "Odisha",
    "Rajasthan",
    "Kolkata",
  ],
};
