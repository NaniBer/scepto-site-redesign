export const CATEGORIES = [
  {
    id: "water-pumps",
    label: "Water Pumps",
    desc: "Submersible, booster and solar pumps with drives, control panels and casings for farms, homes and industry.",
  },
  {
    id: "ups",
    label: "UPS",
    desc: "Online double-conversion UPS systems for banks, offices, data rooms and industry.",
  },
  {
    id: "solar",
    label: "Solar Products",
    desc: "Solar PV modules, hybrid inverters and lithium energy storage for homes, farms and businesses.",
  },
  {
    id: "water-filters",
    label: "Water Filters",
    desc: "Water treatment and filtration from household needs to industrial plants.",
  },
  {
    id: "generators",
    label: "Generators",
    desc: "Diesel generators for prime and standby power, with portable options.",
  },
  {
    id: "other",
    label: "Other Products",
    desc: "Precision cooling and critical infrastructure for data centres and server rooms.",
  },
];

const CATEGORY_BY_PRODUCT = {
  "impo-pumps": "water-pumps",
  "shiyuan-pumps": "water-pumps",
  "micno-pump-inverters": "water-pumps",
  "pibo-control-panels": "water-pumps",
  "steel-casings": "water-pumps",
  "kstar-ups": "ups",
  "kstar-inverters": "solar",
  "energy-storage": "solar",
  "ja-solar-modules": "solar",
  "kaz-water-treatment": "water-filters",
  "keypower-generators": "generators",
  "kstar-cooling": "other",
  "kstar-data-centres": "other",
};

const CATEGORY_KEYWORDS = [
  ["water-filters", /filter|treatment|purif/i],
  ["generators", /generator|genset/i],
  ["ups", /\bups\b/i],
  ["water-pumps", /pump|casing|riser|control panel/i],
  ["solar", /solar|inverter|battery|batteries|storage|panel/i],
];

export function categoryIdFor(product) {
  if (product.category && CATEGORIES.some((item) => item.id === product.category)) return product.category;
  if (CATEGORY_BY_PRODUCT[product.id]) return CATEGORY_BY_PRODUCT[product.id];
  const text = `${product.title || ""} ${product.subtitle || ""}`;
  const hit = CATEGORY_KEYWORDS.find(([, pattern]) => pattern.test(text));
  return hit ? hit[0] : "other";
}

export function slugify(text = "") {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function productSlug(product) {
  return product.id || slugify(product.title);
}

export function productPath(product) {
  return `/products/${categoryIdFor(product)}/${productSlug(product)}`;
}

export function productModel(product) {
  return (product.model || product.subtitle || "").trim();
}

export function buildCategories(products = []) {
  return CATEGORIES.map((category) => {
    const items = products.filter((product) => categoryIdFor(product) === category.id);
    return {
      ...category,
      items,
      img: (items.find((product) => product.featured) || items[0])?.img,
    };
  }).filter((category) => category.items.length > 0);
}

export function productsForBrand(products = [], brandName = "") {
  const tokens = brandName
    .toLowerCase()
    .split("/")
    .map((token) => token.trim())
    .filter(Boolean);
  return products.filter((product) => {
    const brand = (product.brand || "").toLowerCase();
    return tokens.some((token) => brand.includes(token));
  });
}
