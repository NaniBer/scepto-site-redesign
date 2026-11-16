import { Link } from "react-router-dom";

export default function CategoryTabs({ categories, activeId }) {
  return (
    <nav aria-label="Categories" className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
      {categories.map((item) => (
        <Link
          key={item.id}
          to={`/products/${item.id}`}
          aria-current={item.id === activeId ? "page" : undefined}
          className={`shrink-0 rounded-full px-5 min-h-11 inline-flex items-center text-sm font-medium border transition-colors ${
            item.id === activeId
              ? "bg-inklight text-ink border-inklight"
              : "bg-white text-inklight border-linelight hover:border-volt"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
