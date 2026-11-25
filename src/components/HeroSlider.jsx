import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";

const SLIDE_MS = 6500;

const HEADLINE = [
  ["Powering", ""],
  ["Progress.", ""],
  ["Delivering", "text-volt"],
  ["Solutions.", "text-volt"],
];

export default function HeroSlider({ slides, blurb }) {
  const [slide, setSlide] = useState(0);
  const [prev, setPrev] = useState(null);
  const layerRef = useRef(null);
  const current = slides[slide] || slides[0];

  const go = (next) => {
    if (next === slide) return;
    setPrev(slide);
    setSlide(next);
  };

  useEffect(() => {
    setSlide(0);
    setPrev(null);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => {
      setPrev(slide);
      setSlide((slide + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearTimeout(id);
  }, [slide, slides.length]);

  useEffect(() => {
    if (prev === null) return;
    const id = setTimeout(() => setPrev(null), 1700);
    return () => clearTimeout(id);
  }, [prev]);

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
      aria-roledescription="carousel"
      aria-label="Scepto Import PLC highlights"
    >
      <div ref={layerRef} className="absolute inset-x-0 -top-[6%] -bottom-[6%] will-change-transform">
        {slides.map((s, i) => (
          <div
            key={`${s.src}-${i}`}
            className={`hero-slide ${i % 2 ? "pan-alt" : ""} absolute inset-0 overflow-hidden ${i === slide ? "is-active" : ""} ${
              i === prev ? "is-leaving" : ""
            }`}
            aria-hidden={i !== slide}
          >
            <img
              src={s.src}
              alt={s.alt}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              className="w-full h-full object-cover"
              style={{ objectPosition: s.position || "50% 45%" }}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-deep/95 via-deep/75 to-deep/30 pointer-events-none" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-deep via-transparent to-deep/70 pointer-events-none" />

      <div className="relative z-[3] shell w-full flex-1 flex flex-col justify-center pt-32 pb-36 md:pb-40">
        <div className="max-w-2xl hero-copy" key={slide}>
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

      <div className="absolute z-[3] bottom-0 inset-x-0 pb-8 md:pb-10">
        <div className="shell flex items-end gap-3 md:gap-4">
          {slides.map((s, i) => (
            <button
              key={`${s.src}-${i}`}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}: ${s.title || s.alt}`}
              aria-current={i === slide}
              className="group flex-1 text-left min-w-0 pt-3 -mt-3 pb-4 -mb-4"
            >
              <span
                className={`hidden md:block truncate text-[11px] uppercase tracking-[0.14em] mb-3 transition-colors ${
                  i === slide ? "text-ink" : "text-ink/45 group-hover:text-ink/80"
                }`}
              >
                {s.title || s.alt}
              </span>
              <span className="block h-[3px] rounded-full bg-ink/20 overflow-hidden">
                <span
                  key={i === slide ? `run-${slide}` : `idle-${i}`}
                  className={`hero-bar ${i < slide ? "is-done" : ""} ${i === slide ? "is-running" : ""}`}
                  style={{ "--hero-ms": `${SLIDE_MS}ms` }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
