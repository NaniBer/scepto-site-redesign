import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import CategoryTabs from "../components/products/CategoryTabs";
import ProductGrid from "../components/products/ProductGrid";
import { buildCategories } from "../data/catalogue.js";
import { useContent } from "../data/ContentContext";

export default function ProductCategory() {
  const { category: categoryId } = useParams();
  const { products, domains } = useContent();
  const categories = buildCategories(products, domains);
  const category = categories.find((item) => item.id === categoryId);

  useEffect(() => {
    if (category) document.title = `${category.label} — Scepto Import PLC`;
  }, [category]);

  if (!category) return <Navigate to="/products" replace />;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Products", to: "/products" }, { label: category.label }]}
        eyebrow="Product category"
        title={category.label}
        lead={category.desc}
      />

      <section className="bg-paper text-inklight pt-8 pb-12 md:pb-16">
        <div className="shell">
          <CategoryTabs categories={categories} activeId={category.id} />
          <ProductGrid products={category.items} className="mt-10" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
