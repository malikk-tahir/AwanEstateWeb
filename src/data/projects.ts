/**
 * Featured work shown in the staggered portfolio grid.
 * TODO: Replace with Awan Real Estate's real project names, locations, descriptions
 * features and photos. The summaries, features and galleries below are placeholders
 * built from the template images in /public.
 */
export type ProjectPhoto = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

/** Intrinsic sizes of the images in /public used by the project galleries. */
const sizes: Record<string, [number, number]> = {
  "/portfolio-thumb-1.webp": [655, 376],
  "/portfolio-thumb-2.webp": [512, 316],
  "/portfolio-thumb-3.webp": [512, 316],
  "/portfolio-thumb-4.webp": [655, 376],
  "/project-gullary-1.webp": [710, 640],
  "/project-gullary-2.webp": [710, 640],
  "/project-gullary-3.webp": [710, 640],
  "/services-img-1.webp": [270, 260],
  "/services-img-2.webp": [270, 260],
  "/services-img-3.webp": [270, 260],
  "/services-img-4.webp": [270, 260],
  "/blog-thumb-4.webp": [420, 520],
  "/blog-thumb-5.webp": [420, 520],
  "/blog-thumb-6.webp": [420, 520],
  "/solid-bg.webp": [1860, 930],
  "/feature-bg.webp": [1860, 935],
  "/cta-bg.webp": [1860, 820],
  "/contect-bg.webp": [1860, 1200],
  "/hero-bg-long-1.webp": [1920, 1060],
  "/about-thumb.webp": [578, 447],
};

function photo(src: string, caption: string): ProjectPhoto {
  const [width, height] = sizes[src];
  return { src, width, height, caption };
}

export type Project = {
  title: string;
  location: string;
  category: string;
  image: string;
  width: number;
  height: number;
  /** Shown in the project details dialog. */
  summary: string;
  features: string[];
  /** Photos shown in the full-screen project view. */
  gallery: ProjectPhoto[];
};

export const projects: Project[] = [
  {
    title: "Residential apartments",
    location: "Apartment living, built to last",
    category: "Residential",
    image: "/portfolio-thumb-1.webp",
    width: 655,
    height: 376,
    summary:
      "Well-planned apartment buildings designed for everyday comfort, with layouts that make the most of natural light and finishes chosen to last.",
    features: [
      "Efficient layouts that use every room well",
      "Durable, low-maintenance finishes",
      "Secure entrances and shared spaces",
      "Guidance from booking to handover",
    ],
    gallery: [
      photo("/portfolio-thumb-1.webp", "Open-plan dining"),
      photo("/blog-thumb-6.webp", "City apartment tower"),
      photo("/project-gullary-1.webp", "Living room"),
      photo("/services-img-4.webp", "Bright family lounge"),
      photo("/solid-bg.webp", "Sunlit interiors"),
      photo("/blog-thumb-5.webp", "Building facade"),
      photo("/project-gullary-3.webp", "Warm, lived-in spaces"),
    ],
  },
  {
    title: "Commercial offices",
    location: "Modern workspaces for growing teams",
    category: "Commercial",
    image: "/portfolio-thumb-2.webp",
    width: 512,
    height: 316,
    summary:
      "Flexible office spaces built for productive teams, combining open work areas with practical services and a professional first impression.",
    features: [
      "Open, adaptable floor plans",
      "Reliable building services",
      "Convenient access and parking",
      "Fit-out support for new tenants",
    ],
    gallery: [
      photo("/portfolio-thumb-2.webp", "Evening exterior"),
      photo("/blog-thumb-5.webp", "Office frontage"),
      photo("/hero-bg-long-1.webp", "Glass and steel design"),
      photo("/blog-thumb-6.webp", "Business district"),
      photo("/contect-bg.webp", "Street-level entrance"),
      photo("/services-img-1.webp", "Glass pavilion"),
    ],
  },
  {
    title: "Family villas",
    location: "Private homes with open layouts",
    category: "Villas",
    image: "/portfolio-thumb-3.webp",
    width: 512,
    height: 316,
    summary:
      "Private family homes with open living areas, generous outdoor space and careful attention to detail in every room.",
    features: [
      "Open-plan living and dining",
      "Private gardens and outdoor areas",
      "Quality materials throughout",
      "Designs suited to family life",
    ],
    gallery: [
      photo("/portfolio-thumb-3.webp", "Villa exterior"),
      photo("/services-img-3.webp", "Poolside terrace"),
      photo("/feature-bg.webp", "A-frame retreat"),
      photo("/services-img-2.webp", "Welcoming entrance"),
      photo("/cta-bg.webp", "Family home at dusk"),
      photo("/project-gullary-3.webp", "Family lounge"),
      photo("/services-img-4.webp", "Living room"),
    ],
  },
  {
    title: "Mixed-use developments",
    location: "Retail, living and leisure together",
    category: "Mixed-use",
    image: "/portfolio-thumb-4.webp",
    width: 655,
    height: 376,
    summary:
      "Developments that bring homes, shops and leisure together, creating lively places where people can live, work and spend time.",
    features: [
      "Residential and retail in one place",
      "Walkable, well-connected layouts",
      "Shared public and green spaces",
      "Long-term value for investors",
    ],
    gallery: [
      photo("/portfolio-thumb-4.webp", "Townhouse homes"),
      photo("/about-thumb.webp", "Heritage conversion"),
      photo("/blog-thumb-4.webp", "Modern frontage"),
      photo("/project-gullary-2.webp", "Landscaped residences"),
      photo("/contect-bg.webp", "Public spaces"),
      photo("/hero-bg-long-1.webp", "Residential pavilion"),
      photo("/solid-bg.webp", "Shared living areas"),
    ],
  },
];

export const galleryImages = [
  "/project-gullary-1.webp",
  "/project-gullary-2.webp",
  "/project-gullary-3.webp",
] as const;
