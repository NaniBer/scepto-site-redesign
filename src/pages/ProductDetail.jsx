import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import Magnetic from "../components/Magnetic";
import PageHero from "../components/PageHero";
import ProductGallery from "../components/products/ProductGallery";
import ProductSpecs from "../components/products/ProductSpecs";
import RelatedProducts from "../components/products/RelatedProducts";
import Reveal from "../components/Reveal";
import { buildCategories, productModel, productPath, productSlug } from "../data/catalogue.js";
import { useContent } from "../data/ContentContext";

function splitSpec(text) {
  const index = text.indexOf(":");
  if (index > 0 && index < 40) return [text.slice(0, index).trim(), text.slice(index + 1).trim()];
  return [null, text.trim()];
}

export default function ProductDetail() {
  const { category: categoryId, slug } = useParams();
  const { products, contact } = useContent();
  const categories = buildCategories(products);
  const category = categories.find((item) => item.id === categoryId);
  const product = category?.items.find((item) => productSlug(item) === slug);

  useEffect(() => {
    if (product) document.title = `${product.title} — Scepto Import PLC`;
  }, [product]);

  if (!product) {
    const moved = products.find((item) => productSlug(item) === slug);
    if (moved) return <Navigate to={productPath(moved)} replace />;
    return <Navigate to={category ? `/products/${category.id}` : "/products"} replace />;
  }

  const images = [product.img, ...(product.gallery || [])].filter(Boolean);
  const specs = (product.tags || []).filter((tag) => tag.trim()).map(splitSpec);
  const keyed = specs.length > 0 && specs.every(([key]) => key);
  const model = productModel(product);
  const related = category.items.filter((item) => item !== product).slice(0, 3);
  const quoteHref = `/contact?product=${encodeURIComponent(product.title)}`;

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Products", to: "/products" },
          { label: category.label, to: `/products/${category.id}` },
          { label: product.title },
        ]}
        eyebrow={product.brand}
        title={product.title}
        lead={model}
      />

      <section className="bg-paper text-inklight py-12 md:py-16">
        <div className="shell grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <ProductGallery key={images[0]} images={images} title={product.title} brand={product.brand} />
          </Reveal>

          <Reveal delay={120}>
            <span className="chip-amber">{product.brand}</span>
            <h2 className="font-display font-semibold text-2xl md:text-3xl mt-5 tracking-tight">About this product</h2>
            <p className="text-[15px] md:text-base font-light text-mistlight mt-4 leading-relaxed">{product.desc}</p>
            {product.note && <p className="text-sm font-medium mt-4 text-amber-ink">{product.note}</p>}

            {specs.length > 0 && <ProductSpecs specs={specs} keyed={keyed} />}

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Magnetic>
                <Link to={quoteHref} className="btn-volt w-full sm:w-auto">
                  Request a quote <span className="btn-arrow">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light w-full sm:w-auto"
                >
                  Ask on WhatsApp
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && <RelatedProducts label={category.label} items={related} />}

      <CtaBand />
    </>
  );
}
