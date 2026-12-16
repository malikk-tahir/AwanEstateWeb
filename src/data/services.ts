export type Service = {
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Real estate development",
    description:
      "We take projects from land selection and planning through to completed, ready-to-live homes and commercial spaces built to last.",
    image: "/services-img-1.webp",
    tags: ["Residential", "Commercial", "Planning"],
  },
  {
    title: "Sales and marketing",
    description:
      "From valuation to final handover, we connect the right buyers with the right properties through clear, honest guidance.",
    image: "/services-img-2.webp",
    tags: ["Buying", "Selling", "Valuation"],
  },
  {
    title: "Construction management",
    description:
      "Our construction team manages schedules, budgets and site quality so every build is delivered on time and to specification.",
    image: "/services-img-3.webp",
    tags: ["Construction", "Supervision", "Quality"],
  },
  {
    title: "Investment and capital",
    description:
      "We help investors identify promising properties and structure purchases that protect value and support long-term returns.",
    image: "/services-img-4.webp",
    tags: ["Investment", "Advisory", "Portfolio"],
  },
  {
    title: "Architecture and designing",
    description:
      "Modern architectural designs that blend comfort, function and timeless aesthetics, planned around the way people live and work.",
    image: "/services-img-2.webp",
    tags: ["Architecture", "Interiors", "Design"],
  },
];
