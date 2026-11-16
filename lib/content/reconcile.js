const PRODUCT_ALIASES = {
  "impo-pumps": ["Pumps", "Submersible & Booster Pumps"],
  "shiyuan-pumps": ["Solar & Specialty Pumps"],
  "keypower-generators": ["Generators"],
  "kstar-ups": ["UPS Systems"],
  "kstar-inverters": ["Hybrid Inverters", "Hybrid & Off-grid Inverters"],
  "energy-storage": ["Energy Storage", "Energy Storage (Batteries)"],
  "kstar-cooling": ["Precision Cooling"],
  "kstar-data-centres": ["Data Centres"],
  "ja-solar-modules": ["Solar PV Modules"],
  "micno-pump-inverters": ["Solar Pump Inverters"],
  "pibo-control-panels": ["Control Panels"],
  "kaz-water-treatment": ["Water Treatment & Controls", "Water Treatment / Filters"],
  "steel-casings": ["Steel Casings & Riser Pipes"],
};

function mergeNamed(existing = [], desired = [], key = "name") {
  return [
    ...desired.map((item) => ({ ...item, ...existing.find((previous) => previous[key] === item[key]) })),
    ...existing.filter((item) => !desired.some((next) => next[key] === item[key])),
  ];
}

export function reconcileContent(live, desired) {
  const used = new Set();
  const products = desired.products.map((product) => {
    const previous = live.products?.find((item) => item.id === product.id || PRODUCT_ALIASES[product.id]?.includes(item.title));
    if (previous) used.add(previous);
    const keepImage = previous?.img && !(product.id === "pibo-control-panels" && previous.img === "/images/accessories/changeover-switch.jpeg");
    return { ...previous, ...product, ...(keepImage ? { img: previous.img } : {}) };
  });
  products.push(...(live.products || []).filter((item) => !used.has(item)).map((item) => ({ ...item })));
  products.forEach((item, index) => { item.num = String(index + 1).padStart(2, "0"); });
  const departments = desired.departments.map((department) => {
    const previous = live.departments?.find((item) => item.name === department.name || department.name === "Sales Engineer" && item.name === "Sales Engineering");
    return { ...department, ...previous, name: department.name, num: department.num };
  });
  const partners = desired.partners.map((partner) => {
    const previous = live.partners?.find((item) => item.name === partner.name);
    return { ...previous, ...partner, ...(previous?.logo ? { logo: previous.logo } : {}) };
  });
  partners.push(...(live.partners || []).filter((item) => !desired.partners.some((partner) => partner.name === item.name)));
  return {
    ...live,
    blurb: desired.blurb,
    foundedYear: desired.foundedYear,
    aboutParagraphs: [desired.aboutParagraphs[0], ...(live.aboutParagraphs?.slice(1) || desired.aboutParagraphs.slice(1))],
    contact: { ...desired.contact, ...live.contact, landline: live.contact?.landline || desired.contact.landline, landlineHref: live.contact?.landlineHref || desired.contact.landlineHref, mapLink: live.contact?.mapLink || desired.contact.mapLink },
    stats: [desired.stats[0], ...(live.stats || desired.stats).slice(1)],
    products,
    partners,
    departments,
    domains: mergeNamed(live.domains, desired.domains, "id"),
    accessories: mergeNamed(live.accessories, desired.accessories),
    clients: live.clients || desired.clients,
    projects: live.projects || desired.projects,
  };
}
