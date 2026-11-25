import { useState } from "react";
import { Link } from "react-router-dom";
import { productModel, productPath } from "../../data/catalogue.js";

export default function ProductsMenu({ categories, onNavigate }) {
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const active = categories.find((category) => category.id === activeId) || categories[0];
  if (!active) return null;

  return (
    <div className="shell grid grid-cols-12 gap-8 py-8">
      <ul className="col-span-3 space-y-1" role="menu">
        {categories.map((category) => (
          <li key={category.id} role="none">
            <Link
              to={`/products/${category.id}`}
              onClick={onNavigate}
              role="menuitem"
              className={`mega-link ${category.id === active.id ? "is-active" : ""}`}
              onMouseEnter={() => setActiveId(category.id)}
              onFocus={() => setActiveId(category.id)}
            >
              <span>{category.label}</span>
              <span className="mega-arrow" aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>

      <div key={active.id} className="col-span-9 mega-fly border-l border-line pl-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-mist">{active.items.length} {active.items.length === 1 ? "product line" : "product lines"}</p>
            <p className="font-display font-semibold text-2xl text-ink mt-2">{active.label}</p>
          </div>
          <Link to={`/products/${active.id}`} onClick={onNavigate} className="btn-ghost text-sm !py-2 !px-4">
            View all <span className="btn-arrow">→</span>
          </Link>
        </div>
        <ul className="grid grid-cols-4 gap-3 mt-5">
          {active.items.slice(0, 8).map((product) => (
            <li key={product.id || product.title}>
              <Link to={productPath(product)} onClick={onNavigate} className="mega-tile group">
                <span className="block aspect-[5/3] bg-tile rounded-lg overflow-hidden relative">
                  <img src={product.img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="block mt-3 text-sm font-semibold text-ink leading-snug">{product.title}</span>
                <span className="block text-xs font-light text-mist mt-0.5 truncate">{productModel(product) || product.brand}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
