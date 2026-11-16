import { useState } from "react";

export default function ProductGallery({ images, title, brand }) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:sticky lg:top-28">
      <div className="relative aspect-square bg-white border border-linelight rounded-2xl overflow-hidden zoom">
        <img
          src={images[active] || images[0]}
          alt={`${title} — ${brand}`}
          className="absolute inset-0 w-full h-full object-contain p-[8%]"
        />
      </div>
      {images.length > 1 && (
        <ul className="flex gap-3 mt-4 overflow-x-auto no-scrollbar">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className={`w-20 h-20 rounded-xl bg-white border overflow-hidden transition-colors ${
                  i === active ? "border-volt" : "border-linelight hover:border-mistlight"
                }`}
              >
                <img src={src} alt="" loading="lazy" className="w-full h-full object-contain p-2" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
