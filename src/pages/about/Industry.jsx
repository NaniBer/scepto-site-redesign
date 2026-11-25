import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CtaBand from "../../components/CtaBand";
import PageHero from "../../components/PageHero";
import ProductGrid from "../../components/products/ProductGrid";
import SectionHead from "../../components/SectionHead";
import { useContent } from "../../data/ContentContext";
import { sectorCategories, sectorPath, sectorSlug } from "../../data/aboutMenu.js";
import { buildCategories } from "../../data/catalogue.js";

export default function Industry() {
  const { slug } = useParams();
  const { sectors, products } = useContent();
  const sector = sectors.find((item) => sectorSlug(item) === slug);
  const categories = buildCategories(products);

  useEffect(() => {
    if (sector) document.title = `${sector.sector} — Scepto Import PLC`;
  }, [sector]);

  if (!sector) return <Navigate to="/about/industries" replace />;

  const matched = categories.filter((category) => sectorCategories(sector).includes(category.id));
  const items = matched.flatMap((category) => category.items);
  const image = matched[0]?.img;
  const others = sectors.filter((item) => item !== sector);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "About", to: "/about" },
          { label: "Industries We Power", to: "/about/industries" },
          { label: sector.sector },
        ]}
        eyebrow={sector.tag}
        image={image}
        title={sector.sector}
        lead={sector.desc}
      />
      {items.length > 0 && (
        <section className="bg-paper text-inklight py-12 md:py-16">
          <div className="shell">
            <SectionHead tone="light" eyebrow="What we supply" title={`Equipment for ${sector.sector.toLowerCase()}`} />
            <ProductGrid products={items} className="mt-10" />
          </div>
        </section>
      )}
      <section className="bg-bg text-ink py-12 md:py-16">
        <div className="shell">
          <SectionHead eyebrow="Industries" title="Other industries we power" />
          <ul className="flex flex-wrap gap-3 mt-8">
            {others.map((item) => (
              <li key={item.sector}>
                <Link to={sectorPath(item)} className="btn-ghost">
                  {item.sector} <span className="btn-arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
