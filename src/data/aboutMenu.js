import { slugify } from "./catalogue.js";

export const MENU_SECTOR_COUNT = 3;

export function sectorSlug(sector) {
  return slugify(sector.sector);
}

export function sectorPath(sector) {
  return `/about/industries/${sectorSlug(sector)}`;
}

export function buildAboutMenu(sectors = []) {
  return [
    {
      label: "Industries We Power",
      to: "/about/industries",
      children: sectors.slice(0, MENU_SECTOR_COUNT).map((sector) => ({
        label: sector.sector,
        to: sectorPath(sector),
      })),
    },
    { label: "Organizations We Serve", to: "/about/organizations" },
    { label: "How We Work", to: "/about/how-we-work" },
    { label: "Departments", to: "/about/departments" },
  ];
}

const SECTOR_CATEGORIES = {
  agriculture: ["water-pumps"],
  "banking-and-it": ["ups", "other"],
  industry: ["generators", "water-pumps"],
  households: ["solar"],
};

export function sectorCategories(sector) {
  return SECTOR_CATEGORIES[sectorSlug(sector)] || [];
}
