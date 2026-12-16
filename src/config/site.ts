/**
 * Central business details for Awan Real Estate.
 *
 * TODO: Replace the placeholder contact details, address, social links and
 * production URL below with Awan Real Estate's real information before launch.
 */
export const siteConfig = {
  name: "Awan Real Estate",
  legalName: "Awan Real Estate and Constructors",
  url: "https://www.example.com",
  description:
    "Awan Real Estate and Constructors develops, builds and markets residential and commercial properties, guiding buyers and investors from first visit to final handover.",
  tagline: "Defining the standards of real estate development",
  contact: {
    phoneDisplay: "+92 333 5102235",
    phoneHref: "tel:+923335102235",
    email: "info@example.com",
    /** WhatsApp number with country code, e.g. +92 333 5102235 (spaces, + and dashes are ignored). */
    whatsappNumber: "+923335102235",
    whatsappMessage: "Hello Awan Real Estate, I would like to know more about your properties.",
    addressLine1: "Office address, Street name",
    addressLine2: "City, Country",
  },
  social: [
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "YouTube", href: "#", icon: "youtube" },
  ],
} as const;

export type SocialIcon = (typeof siteConfig.social)[number]["icon"];
