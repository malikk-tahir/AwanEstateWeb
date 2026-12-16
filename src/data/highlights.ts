import type { LucideIcon } from "lucide-react";
import { Handshake, Layers, ShieldCheck, Sprout } from "lucide-react";

export type Highlight = {
  title: string;
  description: string;
};

/** Glass cards along the bottom of the hero. */
export const heroHighlights: Highlight[] = [
  {
    title: "High quality construction",
    description:
      "Every project is built with carefully chosen materials and checked at each stage of work.",
  },
  {
    title: "Professional service",
    description:
      "Our team is ready to answer questions and guide you through every step of buying or building.",
  },
  {
    title: "Real partnership",
    description:
      "We work alongside clients and investors with clear communication from start to finish.",
  },
];

export type Value = Highlight & { icon: LucideIcon };

/** Our-values grid on the dark parallax panel. */
export const values: Value[] = [
  {
    icon: Sprout,
    title: "Quality homes",
    description: "Thoughtfully planned spaces built for everyday comfort",
  },
  {
    icon: Layers,
    title: "Lasting construction",
    description: "Sound engineering and materials chosen to stand the test of time",
  },
  {
    icon: ShieldCheck,
    title: "Transparent dealings",
    description: "Clear documentation and honest advice on every transaction",
  },
  {
    icon: Handshake,
    title: "Client-focused service",
    description: "Support from first enquiry to handover and beyond",
  },
];

/**
 * Round badges beside the About heading.
 * TODO: Swap for real figures (e.g. founding year, completed projects) when available.
 */
export const aboutBadges = [
  { label: "Trusted", value: "Advice" },
  { label: "Quality", value: "Builds" },
] as const;
