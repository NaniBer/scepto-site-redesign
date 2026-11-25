import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function CategoriesGrid({ categories }) {
  return (
    <section className="bg-paper text-inklight py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <SectionHead
            tone="light"
            eyebrow="Our products"
            title="Energy, water & electromechanical — one supplier"
          />
          <Link to="/products" className="btn-ghost-light shrink-0">
            View all products <span className="btn-arrow">→</span>
          </Link>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-12">
          {categories.map((category, i) => (
            <li key={category.id}>
              <Reveal delay={i * 90} className="h-full">
                <Link to={`/products/${category.id}`} className="product-card h-full group">
                  <div className="aspect-[4/3] bg-tile relative overflow-hidden">
                    <img
                      src={category.img}
                      alt=""
                      loading="lazy"
                      className="product-img absolute inset-0 w-full h-full object-contain p-[9%]"
                    />
                  </div>
                  <div className="p-5 md:p-6 flex flex-col flex-1">
                    <h3 className="font-display font-semibold text-xl tracking-tight">{category.label}</h3>
                    <p className="text-sm font-light text-mistlight mt-2 leading-relaxed flex-1">{category.desc}</p>
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-linelight">
                      <span className="text-xs text-mistlight uppercase tracking-[0.14em]">
                        {category.items.length} {category.items.length === 1 ? "line" : "lines"}
                      </span>
                      <span className="card-cta">
                        Explore <span className="btn-arrow">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
