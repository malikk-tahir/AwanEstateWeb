import {
  ArrowUpDown,
  Baby,
  Building2,
  Cctv,
  Coffee,
  Dumbbell,
  Flame,
  Presentation,
  ShieldCheck,
  ShoppingBag,
  SquareParking,
  Sun,
  Trees,
  UtensilsCrossed,
  Waves,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Projects shown on the home page and on their own detail pages (/projects/[slug]).
 *
 * TODO: Replace with Awan Real Estate's real projects before launch. Every detail
 * below (status, areas, dates, specs, amenities, descriptions and photos) is SAMPLE
 * content, and the photos are template images from /public.
 */

export type PhotoTag = "Exterior" | "Interior";

export type ProjectPhoto = {
  src: string;
  width: number;
  height: number;
  caption: string;
  tag: PhotoTag;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type Amenity = {
  label: string;
  icon: LucideIcon;
};

export type Project = {
  slug: string;
  title: string;
  /** Short line under the title on the home page card. */
  location: string;
  /** Area or neighbourhood shown in the orange pill on the detail page. */
  area: string;
  category: string;
  image: string;
  width: number;
  height: number;
  /** One-sentence summary, also used as the page's meta description. */
  summary: string;
  /** Large image behind the key-facts box on the detail page. */
  coverImage: string;
  status: string;
  projectType: string;
  projectArea: string;
  completion: string;
  priceRange: string;
  description: string;
  specs: ProjectFact[];
  highlightsText: string;
  highlights: string[];
  highlightImage: string;
  amenities: Amenity[];
  gallery: ProjectPhoto[];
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

function photo(src: string, caption: string, tag: PhotoTag): ProjectPhoto {
  const [width, height] = sizes[src];
  return { src, width, height, caption, tag };
}

export const projects: Project[] = [
  {
    slug: "residential-apartments",
    title: "Residential apartments",
    location: "Apartment living, built to last",
    area: "City centre",
    category: "Residential",
    image: "/portfolio-thumb-1.webp",
    width: 655,
    height: 376,
    summary:
      "Well-planned apartment buildings designed for everyday comfort, with layouts that make the most of natural light and finishes chosen to last.",
    coverImage: "/solid-bg.webp",
    status: "Under construction",
    projectType: "Apartment building",
    projectArea: "48,500 sq. ft.",
    completion: "December 2027",
    priceRange: "Price on request",
    description:
      "Our residential apartments bring together efficient planning, quality construction and a convenient city location. Every unit is laid out to make the most of natural light and cross ventilation, with durable, low-maintenance finishes chosen for long-term value. Residents enjoy secure entrances, shared spaces and reliable building services, supported by our team from booking all the way to handover.",
    specs: [
      { label: "Apartment sizes", value: "850 – 1,650 sq. ft." },
      { label: "Bedrooms", value: "1, 2 & 3" },
      { label: "Bathrooms", value: "1 – 3" },
      { label: "Floors", value: "Ground + 9" },
      { label: "Parking", value: "Basement parking" },
    ],
    highlightsText:
      "Designed for modern families and young professionals, the building balances private comfort with shared amenities, close to schools, shopping and main roads.",
    highlights: [
      "Efficient layouts that use every room well",
      "Durable, low-maintenance finishes",
      "Secure entrances and shared spaces",
      "Guidance from booking to handover",
    ],
    highlightImage: "/project-gullary-1.webp",
    amenities: [
      { label: "CCTV", icon: Cctv },
      { label: "24/7 Security", icon: ShieldCheck },
      { label: "Elevators", icon: ArrowUpDown },
      { label: "Backup power", icon: Zap },
      { label: "Parking", icon: SquareParking },
      { label: "Gym", icon: Dumbbell },
      { label: "Kids play area", icon: Baby },
      { label: "Rooftop garden", icon: Trees },
      { label: "Gas supply", icon: Flame },
      { label: "Internet ready", icon: Wifi },
      { label: "Café", icon: Coffee },
      { label: "Shops nearby", icon: ShoppingBag },
    ],
    gallery: [
      photo("/portfolio-thumb-1.webp", "Open-plan dining", "Interior"),
      photo("/blog-thumb-6.webp", "City apartment tower", "Exterior"),
      photo("/project-gullary-1.webp", "Living room", "Interior"),
      photo("/blog-thumb-5.webp", "Building facade", "Exterior"),
      photo("/services-img-4.webp", "Bright family lounge", "Interior"),
      photo("/project-gullary-3.webp", "Warm, lived-in spaces", "Interior"),
    ],
  },
  {
    slug: "commercial-offices",
    title: "Commercial offices",
    location: "Modern workspaces for growing teams",
    area: "Business district",
    category: "Commercial",
    image: "/portfolio-thumb-2.webp",
    width: 512,
    height: 316,
    summary:
      "Flexible office spaces built for productive teams, combining open work areas with practical services and a professional first impression.",
    coverImage: "/hero-bg-long-1.webp",
    status: "Booking open",
    projectType: "Office building",
    projectArea: "62,000 sq. ft.",
    completion: "June 2027",
    priceRange: "Price on request",
    description:
      "Our commercial offices are designed for businesses that want room to grow. Open, adaptable floor plates can be configured as open-plan work areas, private offices or meeting suites, while reliable building services keep teams productive every day. A strong street presence, convenient access and dedicated parking give clients and staff a professional first impression.",
    specs: [
      { label: "Office sizes", value: "1,200 – 12,000 sq. ft." },
      { label: "Floors", value: "Ground + 7" },
      { label: "Ceiling height", value: "11 ft. clear" },
      { label: "Lifts", value: "3 passenger, 1 service" },
      { label: "Parking", value: "Multi-level parking" },
    ],
    highlightsText:
      "Located in a busy business district with easy access to main roads, the building suits growing companies, regional offices and professional services firms.",
    highlights: [
      "Open, adaptable floor plans",
      "Reliable building services",
      "Convenient access and parking",
      "Fit-out support for new tenants",
    ],
    highlightImage: "/portfolio-thumb-2.webp",
    amenities: [
      { label: "CCTV", icon: Cctv },
      { label: "24/7 Security", icon: ShieldCheck },
      { label: "Elevators", icon: ArrowUpDown },
      { label: "Backup power", icon: Zap },
      { label: "Parking", icon: SquareParking },
      { label: "Meeting rooms", icon: Presentation },
      { label: "High-speed internet", icon: Wifi },
      { label: "Food court", icon: UtensilsCrossed },
      { label: "Café", icon: Coffee },
      { label: "Retail units", icon: ShoppingBag },
      { label: "Solar panels", icon: Sun },
      { label: "Reception lobby", icon: Building2 },
    ],
    gallery: [
      photo("/portfolio-thumb-2.webp", "Evening exterior", "Exterior"),
      photo("/blog-thumb-5.webp", "Office frontage", "Exterior"),
      photo("/hero-bg-long-1.webp", "Glass and steel design", "Exterior"),
      photo("/services-img-1.webp", "Glass pavilion", "Exterior"),
      photo("/portfolio-thumb-1.webp", "Client lounge", "Interior"),
      photo("/solid-bg.webp", "Breakout space", "Interior"),
    ],
  },
  {
    slug: "family-villas",
    title: "Family villas",
    location: "Private homes with open layouts",
    area: "Green suburbs",
    category: "Villas",
    image: "/portfolio-thumb-3.webp",
    width: 512,
    height: 316,
    summary:
      "Private family homes with open living areas, generous outdoor space and careful attention to detail in every room.",
    coverImage: "/cta-bg.webp",
    status: "Ready to move",
    projectType: "Independent villas",
    projectArea: "3,850 sq. ft. per villa",
    completion: "Completed",
    priceRange: "Price on request",
    description:
      "Our family villas are private homes designed around the way families actually live. Open-plan living and dining areas flow onto gardens and terraces, bedrooms are placed for privacy, and quality materials are used throughout. Each villa sits within a secure, green community with space for children to play and neighbours to meet.",
    specs: [
      { label: "Villa size", value: "3,850 sq. ft." },
      { label: "Bedrooms", value: "4 + maid's room" },
      { label: "Bathrooms", value: "4 full, 1 half" },
      { label: "Floors", value: "Ground + 1" },
      { label: "Garage", value: "2 cars" },
    ],
    highlightsText:
      "Set in a quiet, gated community, the villas offer generous plots, landscaped streets and easy access to schools, parks and everyday shopping.",
    highlights: [
      "Open-plan living and dining",
      "Private gardens and outdoor areas",
      "Quality materials throughout",
      "Designs suited to family life",
    ],
    highlightImage: "/feature-bg.webp",
    amenities: [
      { label: "CCTV", icon: Cctv },
      { label: "Gated security", icon: ShieldCheck },
      { label: "Landscaping", icon: Trees },
      { label: "Kids play area", icon: Baby },
      { label: "Swimming pool", icon: Waves },
      { label: "Fitness centre", icon: Dumbbell },
      { label: "Private garage", icon: SquareParking },
      { label: "Backup power", icon: Zap },
      { label: "Gas supply", icon: Flame },
      { label: "Solar ready", icon: Sun },
      { label: "Community café", icon: Coffee },
      { label: "Internet ready", icon: Wifi },
    ],
    gallery: [
      photo("/portfolio-thumb-3.webp", "Villa exterior", "Exterior"),
      photo("/services-img-3.webp", "Poolside terrace", "Exterior"),
      photo("/feature-bg.webp", "A-frame retreat", "Exterior"),
      photo("/services-img-2.webp", "Welcoming entrance", "Exterior"),
      photo("/project-gullary-3.webp", "Family lounge", "Interior"),
      photo("/services-img-4.webp", "Living room", "Interior"),
    ],
  },
  {
    slug: "mixed-use-developments",
    title: "Mixed-use developments",
    location: "Retail, living and leisure together",
    area: "Town centre",
    category: "Mixed-use",
    image: "/portfolio-thumb-4.webp",
    width: 655,
    height: 376,
    summary:
      "Developments that bring homes, shops and leisure together, creating lively places where people can live, work and spend time.",
    coverImage: "/contect-bg.webp",
    status: "Planning stage",
    projectType: "Mixed-use development",
    projectArea: "120,000 sq. ft.",
    completion: "2028",
    priceRange: "Price on request",
    description:
      "Our mixed-use developments combine homes, shops, offices and leisure in one walkable place. Ground-floor retail and cafés bring life to the street, with apartments and workspaces above and shared green spaces in between. The result is a neighbourhood where daily needs are close at hand, and a long-term investment backed by steady demand.",
    specs: [
      { label: "Residential units", value: "Apartments & townhouses" },
      { label: "Retail units", value: "Ground-floor shops" },
      { label: "Office space", value: "Upper floors" },
      { label: "Open space", value: "Plazas & green areas" },
      { label: "Parking", value: "Basement & surface" },
    ],
    highlightsText:
      "Planned as a destination for the whole town, the development links homes, work and leisure with walkable streets, public squares and convenient transport access.",
    highlights: [
      "Residential and retail in one place",
      "Walkable, well-connected layouts",
      "Shared public and green spaces",
      "Long-term value for investors",
    ],
    highlightImage: "/project-gullary-2.webp",
    amenities: [
      { label: "CCTV", icon: Cctv },
      { label: "24/7 Security", icon: ShieldCheck },
      { label: "Shopping", icon: ShoppingBag },
      { label: "Restaurants", icon: UtensilsCrossed },
      { label: "Cafés", icon: Coffee },
      { label: "Public plazas", icon: Trees },
      { label: "Kids play area", icon: Baby },
      { label: "Fitness centre", icon: Dumbbell },
      { label: "Parking", icon: SquareParking },
      { label: "Elevators", icon: ArrowUpDown },
      { label: "Backup power", icon: Zap },
      { label: "Office space", icon: Building2 },
    ],
    gallery: [
      photo("/portfolio-thumb-4.webp", "Townhouse homes", "Exterior"),
      photo("/about-thumb.webp", "Heritage conversion", "Exterior"),
      photo("/blog-thumb-4.webp", "Modern frontage", "Exterior"),
      photo("/project-gullary-2.webp", "Landscaped residences", "Exterior"),
      photo("/contect-bg.webp", "Public spaces", "Exterior"),
      photo("/solid-bg.webp", "Shared living areas", "Interior"),
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const galleryImages = [
  "/project-gullary-1.webp",
  "/project-gullary-2.webp",
  "/project-gullary-3.webp",
] as const;
