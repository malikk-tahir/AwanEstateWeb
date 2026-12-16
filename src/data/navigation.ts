export type NavItem = {
  label: string;
  href: `#${string}`;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Values", href: "#values" },
  { label: "Contact", href: "#contact" },
];
