const DOMAIN_COPY = {
  solar: "Solar PV modules, hybrid inverters and lithium energy storage for homes, farms and industry.",
  power: "Diesel generators and online UPS systems for dependable backup power.",
  water: "Submersible and solar pumps, pump drives, control panels and water treatment.",
  data: "Precision cooling and critical power for data centres and server rooms.",
};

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
  return `/products/${product.domain}/${productSlug(product)}`;
}

export function productModel(product) {
  return (product.model || product.subtitle || "").trim();
}

export function buildCategories(products = [], domains = []) {
  return domains
    .map((domain) => {
      const items = products.filter((product) => product.domain === domain.id);
      return {
        id: domain.id,
        label: domain.label,
        desc: domain.desc || DOMAIN_COPY[domain.id] || "",
        items,
        img: domain.img || (items.find((product) => product.featured) || items[0])?.img,
      };
    })
    .filter((category) => category.items.length > 0);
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
