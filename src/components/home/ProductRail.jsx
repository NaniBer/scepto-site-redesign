import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, categoryIdFor, productPath } from "../../data/catalogue.js";
import useInView from "../useInView";

export default function ProductRail({ products: PRODUCTS }) {
  const [headRef, headShown] = useInView(0.3);
  const categoryLabel = (product) => CATEGORIES.find((c) => c.id === categoryIdFor(product))?.label;
  const ref = useRef(null);
  const hoverRef = useRef(false);
  const interactRef = useRef(false);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    let last = performance.now();
    let idleTimer;
    const tick = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!hoverRef.current && !interactRef.current) {
        const half = el.scrollWidth / 2;
        el.scrollLeft += 0.032 * dt;
        if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const pauseInteract = () => {
      interactRef.current = true;
      clearTimeout(idleTimer);
    };
    const resumeSoon = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        interactRef.current = false;
      }, 2400);
    };
    el.addEventListener("pointerdown", pauseInteract);
    el.addEventListener("pointerup", resumeSoon);
    el.addEventListener("pointercancel", resumeSoon);
    el.addEventListener("wheel", () => {
      pauseInteract();
      resumeSoon();
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
      el.removeEventListener("pointerdown", pauseInteract);
      el.removeEventListener("pointerup", resumeSoon);
      el.removeEventListener("pointercancel", resumeSoon);
    };
  }, []);

  return (
    <>
      <section className="bg-paper text-inklight pt-12 md:pt-16 pb-4">
        <div className="shell">
          <div ref={headRef} className={`text-center ${headShown ? "is-shown" : ""}`}>
            <h2
              className="reveal-up font-display font-bold text-inklight text-[clamp(1.75rem,3.4vw,2.6rem)] text-balance mx-auto max-w-2xl"
              style={{ letterSpacing: "-0.01em" }}
            >
              Browse what we supply
            </h2>
            <p className="reveal-up eyebrow text-mistlight mt-3" style={{ "--d": "90ms" }}>
              Product lines
            </p>
          </div>
        </div>
      </section>
      <section className="bg-paper text-inklight pb-8 md:pb-10 overflow-x-clip">
        <div className="shell">
          <div className="flex items-center justify-end gap-6 mb-6">
            <div className="w-40 h-[3px] bg-linelight rounded-full overflow-hidden shrink-0">
              <div
                className="h-full bg-volt rounded-full transition-[width] duration-150"
                style={{ width: `${Math.max(8, prog * 92)}%` }}
              />
            </div>
          </div>
        </div>
        <div
          ref={ref}
          onMouseEnter={() => (hoverRef.current = true)}
          onMouseLeave={() => (hoverRef.current = false)}
          onScroll={(e) => {
            const el = e.currentTarget;
            const half = el.scrollWidth / 2;
            setProg(half > 0 ? (el.scrollLeft % half) / half : 0);
          }}
          className="flex gap-5 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 32px, black calc(100% - 32px), transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 32px, black calc(100% - 32px), transparent)",
          }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-5" aria-hidden={copy === 1 || undefined}>
              {PRODUCTS.map((p, i) => (
                <Link
                  key={p.num}
                  to={productPath(p)}
                  className="group w-[240px] md:w-[280px] shrink-0 panel-light relative overflow-hidden"
                >
                  <div className="zoom aspect-square relative">
                    <img
                      src={p.img}
                      alt={`${p.title} — ${p.brand}`}
                      loading={copy === 0 && i < 3 ? "eager" : "lazy"}
                      className="object-contain p-[10%] w-full h-full relative"
                    />
                  </div>
                  <div className="p-4 pt-2.5 border-t border-linelight">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mistlight/70">
                      {categoryLabel(p)}
                    </p>
                    <h3 className="font-display font-semibold text-base text-inklight mt-1.5 tracking-tight group-hover:text-arc transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs font-light text-mistlight/60 mt-1">{p.brand}</p>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
