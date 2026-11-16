import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import AccessoriesSection from "../components/products/AccessoriesSection";
import CategoryCard from "../components/products/CategoryCard";
import ProductGrid from "../components/products/ProductGrid";
import { buildCategories, productsForBrand } from "../data/catalogue.js";
import { useContent } from "../data/ContentContext";

export default function Products() {
  const { products: PRODUCTS, domains: DOMAINS, accessories = [] } = useContent();
  const categories = buildCategories(PRODUCTS, DOMAINS);
  const [params] = useSearchParams();
  const brand = (params.get("brand") || "").trim();
  const brandProducts = brand ? productsForBrand(PRODUCTS, brand) : null;

  useEffect(() => {
    document.title = "Products — Scepto Import PLC";
  }, []);

  if (brandProducts) {
    return (
      <>
        <PageHero
          crumbs={[{ label: "Products", to: "/products" }, { label: brand }]}
          eyebrow="Brand"
          title={brand}
          lead={
            brandProducts.length > 0
              ? `${brandProducts.length} product ${brandProducts.length === 1 ? "line" : "lines"} supplied by Scepto from ${brand}.`
              : `No product lines are listed for ${brand} yet.`
          }
        />
        <section className="bg-paper text-inklight pt-8 pb-12 md:pb-16">
          <div className="shell">
            {brandProducts.length > 0 ? (
              <ProductGrid products={brandProducts} />
            ) : (
              <Link to="/products" className="btn-ghost-light">
                Browse all products <span className="btn-arrow">→</span>
              </Link>
            )}
          </div>
        </section>
        <CtaBand />
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Products"
        title={<>{PRODUCTS.length} product lines. <span className="text-volt">One supplier.</span></>}
        lead="Choose a category to see every product line — solar, power electronics, generators, pumps and water systems, supplied, installed and supported across Ethiopia."
      />

      <section className="bg-paper text-inklight py-12 md:py-16">
        <div className="shell">
          <ul className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {categories.map((category, i) => (
              <li key={category.id}>
                <CategoryCard category={category} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {accessories.length > 0 && <AccessoriesSection accessories={accessories} />}

      <CtaBand />
    </>
  );
}
