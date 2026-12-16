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
    phoneDisplay: "+00 000 000 0000",
    phoneHref: "tel:+000000000000",
    email: "info@example.com",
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
