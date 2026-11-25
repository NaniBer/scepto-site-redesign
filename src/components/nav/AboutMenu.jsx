import { useState } from "react";
import { Link } from "react-router-dom";

export default function AboutMenu({ items, image, onNavigate }) {
  const [sub, setSub] = useState(items.find((item) => item.children)?.label);
  const active = items.find((item) => item.label === sub);

  return (
    <div className="shell grid grid-cols-12 gap-8 py-8">
      <ul className="col-span-4 space-y-1" role="menu">
        <li role="none">
          <Link to="/about" onClick={onNavigate} role="menuitem" className="mega-link" onMouseEnter={() => setSub(null)} onFocus={() => setSub(null)}>
            <span>About Scepto</span>
            <span className="mega-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.to} role="none">
            <Link
              to={item.to}
              onClick={onNavigate}
              role="menuitem"
              aria-haspopup={item.children ? "true" : undefined}
              className={`mega-link ${sub === item.label ? "is-active" : ""}`}
              onMouseEnter={() => setSub(item.children ? item.label : null)}
              onFocus={() => setSub(item.children ? item.label : null)}
            >
              <span>{item.label}</span>
              <span className="mega-arrow" aria-hidden="true">{item.children ? "›" : "→"}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="col-span-3 min-h-[200px]">
        {active?.children && (
          <ul key={active.label} className="mega-fly space-y-1 border-l border-line pl-6" role="menu" aria-label={active.label}>
            {active.children.map((child) => (
              <li key={child.to} role="none">
                <Link to={child.to} onClick={onNavigate} role="menuitem" className="mega-link">
                  <span>{child.label}</span>
                  <span className="mega-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link to="/about" onClick={onNavigate} className="col-span-5 relative rounded-2xl overflow-hidden border border-line min-h-[220px] group" tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/50 to-deep/20" />
        <div className="absolute bottom-0 p-6">
          <p className="eyebrow text-mist">About Scepto</p>
          <p className="font-display font-semibold text-xl text-ink mt-2">Energy, water and electromechanical, done right.</p>
        </div>
      </Link>
    </div>
  );
}
