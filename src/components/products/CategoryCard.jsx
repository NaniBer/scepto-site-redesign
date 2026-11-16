import { Link } from "react-router-dom";
import Reveal from "../Reveal";

export default function CategoryCard({ category, index }) {
  return (
    <Reveal delay={(index % 2) * 90} className="h-full">
      <Link to={`/products/${category.id}`} className="product-card h-full group">
        <div className="relative aspect-[16/10] bg-tile overflow-hidden">
          <img
            src={category.img}
            alt=""
            loading={index < 2 ? "eager" : "lazy"}
            className="product-img absolute inset-0 w-full h-full object-contain p-[7%]"
          />
          <span className="card-badge absolute top-4 right-4 bg-volt text-bg text-xs font-semibold px-3 py-1.5 rounded-full">
            Browse category
          </span>
        </div>
        <div className="p-6 md:p-7 flex flex-col flex-1">
          <h2 className="font-display font-semibold text-2xl tracking-tight">{category.label}</h2>
          <p className="text-sm md:text-[15px] font-light text-mistlight mt-3 leading-relaxed flex-1">
            {category.desc}
          </p>
          <ul className="flex flex-wrap gap-2 mt-5">
            {category.items.slice(0, 4).map((item) => (
              <li key={item.id || item.title} className="chip">
                {item.title}
              </li>
            ))}
            {category.items.length > 4 && <li className="chip">+{category.items.length - 4} more</li>}
          </ul>
          <span className="card-cta mt-6 pt-4 border-t border-linelight">
            View {category.items.length} {category.items.length === 1 ? "product line" : "product lines"}{" "}
            <span className="btn-arrow">→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
