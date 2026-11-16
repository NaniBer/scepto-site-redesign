import ProductCard from "../ProductCard";
import SectionHead from "../SectionHead";

export default function RelatedProducts({ label, items }) {
  return (
    <section className="bg-white text-inklight py-12 md:py-16 border-t border-linelight">
      <div className="shell">
        <SectionHead tone="light" eyebrow="Related" title={`More in ${label}`} />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-10">
          {items.map((item) => (
            <li key={item.id || item.title}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
