import { useEffect } from "react";
import CtaBand from "../components/CtaBand";
import HeroSlider from "../components/HeroSlider";
import PartnersCarousel from "../components/PartnersCarousel";
import WhyScepto from "../components/WhyScepto";
import CategoriesGrid from "../components/home/CategoriesGrid";
import ProductRail from "../components/home/ProductRail";
import StatsBand from "../components/home/StatsBand";
import { useContent } from "../data/ContentContext";
import { buildCategories } from "../data/catalogue.js";
import { DEFAULTS } from "../data/content.js";

export default function Home() {
  const { blurb: BLURB, heroSlides, stats: STATS, domains: DOMAINS, products: PRODUCTS, partners: PARTNERS } = useContent();
  const HERO_SLIDES = heroSlides?.length ? heroSlides : DEFAULTS.heroSlides;
  const categories = buildCategories(PRODUCTS, DOMAINS);

  useEffect(() => {
    document.title = "Scepto Import PLC — Energy · Water · Electromechanical · Ethiopia";
  }, []);

  return (
    <>
      <HeroSlider slides={HERO_SLIDES} blurb={BLURB} />
      <CategoriesGrid categories={categories} />
      <WhyScepto />
      <StatsBand stats={STATS} />
      <ProductRail products={PRODUCTS} domains={DOMAINS} />
      <PartnersCarousel partners={PARTNERS} />
      <CtaBand />
    </>
  );
}
