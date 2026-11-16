import Reveal from "../Reveal";
import ProductCard from "../ProductCard";

export default function ProductGrid({ products, className = "" }) {
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 ${className}`}>
      {products.map((product, i) => (
        <li key={product.id || product.title}>
          <Reveal delay={(i % 3) * 80} className="h-full">
            <ProductCard product={product} priority={i < 3} heading="h2" />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
