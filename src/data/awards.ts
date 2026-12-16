/**
 * Awards list and badge.
 *
 * TODO (required before launch): these entries are SAMPLE CONTENT carried over from
 * the design reference. Replace them with awards Awan Real Estate has actually won,
 * or remove the Awards section. Do not publish unverified awards.
 */
export type AwardItem = {
  year: string;
  title: string;
  category: string;
  image: string;
};

export const awardsTotal = 36;

export const awards: AwardItem[] = [
  { year: "1998", title: "Architecture project of the year", category: "Architecture", image: "/awards-1.webp" },
  { year: "2003", title: "Top residential project award", category: "Real estate", image: "/awards-2.webp" },
  { year: "2009", title: "Sustainable development award", category: "Architecture", image: "/awards-3.webp" },
  { year: "2015", title: "Green building initiative award", category: "Building", image: "/awards-4.webp" },
  { year: "2022", title: "Real estate leadership award", category: "Heritage", image: "/awards-5.webp" },
  { year: "2025", title: "Urban development excellence", category: "Modern", image: "/awards-6.webp" },
];
