import type { LucideIcon } from "lucide-react";
import { Building2, DraftingCompass, Home, PaintRoller, Trees, Warehouse } from "lucide-react";

/**
 * Logo strip below the awards.
 * TODO: Replace these generic placeholder marks with real partner or client logos
 * (add a `logo` image path and render it in Brands.tsx) before launch.
 */
export type Brand = {
  icon: LucideIcon;
  name: string;
  tagline: string;
};

export const brands: Brand[] = [
  { icon: Building2, name: "Real Estate", tagline: "Your tagline here" },
  { icon: Home, name: "Home Builders", tagline: "Your tagline here" },
  { icon: Warehouse, name: "Estate Group", tagline: "Your tagline here" },
  { icon: PaintRoller, name: "Painting House", tagline: "Your tagline here" },
  { icon: Trees, name: "Green Living", tagline: "Your tagline here" },
  { icon: DraftingCompass, name: "Architects", tagline: "Your tagline here" },
];
