export type NavItem = {
  label: string;
  /** Root-relative so the links also work from project detail pages. */
  href: `/#${string}`;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Values", href: "/#values" },
  { label: "Contact", href: "/#contact" },
];
