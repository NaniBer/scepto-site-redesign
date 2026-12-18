import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";

const HEADLINE = [
  ["Powering", ""],
  ["Progress.", ""],
  ["Delivering", "text-volt"],
  ["Solutions.", "text-volt"],
];

export default function HeroSlider({ slides, blurb }) {
  const layerRef = useRef(null);
  const current = slides[0];

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      layer.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-deep min-h-[min(100svh,860px)] flex flex-col"
      aria-label="Scepto Import PLC highlights"
    >
      <div ref={layerRef} className="absolute inset-x-0 -top-[6%] -bottom-[6%] will-change-transform">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={current.src}
            alt={current.alt}
            fetchPriority="high"
            className="w-full h-full object-cover"
            style={{ objectPosition: current.position || "50% 45%" }}
          />
        </div>
      </div>
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-deep/95 via-deep/75 to-deep/30 pointer-events-none" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-deep via-transparent to-deep/70 pointer-events-none" />

      <div className="relative z-[3] shell w-full flex-1 flex flex-col justify-center pt-32 pb-36 md:pb-40">
        <div className="max-w-2xl hero-copy">
          <p className="eyebrow text-ink/85">{current.title || current.alt}</p>
          <h1
            className="hero-h1 font-display font-bold text-[clamp(2.6rem,6.2vw,4.8rem)] leading-[1.03] mt-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            {HEADLINE.map(([word, tone], i) => (
              <span key={word} className="hero-word-mask">
                <span className={`hero-word ${tone}`} style={{ "--i": i }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className="text-lg font-light text-ink/80 max-w-xl mt-6 leading-relaxed">{blurb}</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Magnetic>
              <Link to="/contact" className="btn-volt">
                Request a quote <span className="btn-arrow">→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/products" className="btn-ghost">
                Browse catalogue
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
