import { Link } from "react-router-dom";
import { productModel, productPath } from "../data/catalogue.js";

export default function ProductCard({ product, priority = false, heading: Heading = "h3" }) {
  const model = productModel(product);
  return (
    <Link to={productPath(product)} className="product-card h-full group" aria-label={`${product.title} — view details`}>
      <div className="relative aspect-square bg-tile overflow-hidden">
        <img
          src={product.img}
          alt={`${product.title} — ${product.brand}`}
          loading={priority ? "eager" : "lazy"}
          className="product-img absolute inset-0 w-full h-full object-contain p-[10%]"
        />
        <span className="card-badge absolute top-4 right-4 bg-volt text-bg text-xs font-semibold px-3 py-1.5 rounded-full">
          View details
        </span>
      </div>
      <div className="p-5 md:p-6 flex flex-col flex-1">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-amber-ink">{product.brand}</p>
        <Heading className="font-display font-semibold text-xl tracking-tight mt-2 text-inklight">{product.title}</Heading>
        {model && <p className="text-sm font-light text-mistlight mt-2 leading-relaxed flex-1">{model}</p>}
        <span className="card-cta mt-5 pt-4 border-t border-linelight">
          View details <span className="btn-arrow">→</span>
        </span>
      </div>
    </Link>
  );
}
