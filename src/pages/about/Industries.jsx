import { useEffect } from "react";
import CtaBand from "../../components/CtaBand";
import PageHero from "../../components/PageHero";
import AboutLinks from "../../components/about/AboutLinks";
import SectorCard from "../../components/about/SectorCard";
import { useContent } from "../../data/ContentContext";
import { buildAboutMenu, sectorCategories } from "../../data/aboutMenu.js";
import { buildCategories } from "../../data/catalogue.js";

export default function Industries() {
  const { sectors, products } = useContent();
  const categories = buildCategories(products);

  useEffect(() => {
    document.title = "Industries We Power — Scepto Import PLC";
  }, []);

  const imageFor = (sector) => categories.find((category) => category.id === sectorCategories(sector)[0])?.img;

  return (
    <>
      <PageHero
        crumbs={[{ label: "About", to: "/about" }, { label: "Industries We Power" }]}
        title={
          <>
            Industries we <span className="text-volt">power.</span>
          </>
        }
        lead="From farms and banks to factories and homes, Scepto supplies the equipment that keeps them running."
      />
      <section className="bg-paper text-inklight py-12 md:py-16">
        <div className="shell">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {sectors.map((sector, i) => (
              <li key={sector.sector}>
                <SectorCard sector={sector} image={imageFor(sector)} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <AboutLinks items={buildAboutMenu(sectors)} exclude="/about/industries" />
      <CtaBand />
    </>
  );
}
