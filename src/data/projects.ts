/**
 * Featured work shown in the staggered portfolio grid.
 * TODO: Replace with Awan Real Estate's real project names and locations.
 */
export type Project = {
  title: string;
  location: string;
  category: string;
  image: string;
  width: number;
  height: number;
};

export const projects: Project[] = [
  {
    title: "Residential apartments",
    location: "Apartment living, built to last",
    category: "Residential",
    image: "/portfolio-thumb-1.webp",
    width: 655,
    height: 376,
  },
  {
    title: "Commercial offices",
    location: "Modern workspaces for growing teams",
    category: "Commercial",
    image: "/portfolio-thumb-2.webp",
    width: 512,
    height: 316,
  },
  {
    title: "Family villas",
    location: "Private homes with open layouts",
    category: "Villas",
    image: "/portfolio-thumb-3.webp",
    width: 512,
    height: 316,
  },
  {
    title: "Mixed-use developments",
    location: "Retail, living and leisure together",
    category: "Mixed-use",
    image: "/portfolio-thumb-4.webp",
    width: 655,
    height: 376,
  },
];

export const galleryImages = [
  "/project-gullary-1.webp",
  "/project-gullary-2.webp",
  "/project-gullary-3.webp",
] as const;
