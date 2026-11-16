import { useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";

function Stat({ stat, delay }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (stat.id === "founded" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(stat.num);
      return;
    }
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(eased * stat.num));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stat.num, stat.id]);

  const value = stat.id === "founded" ? stat.num : display === null ? 0 : display;

  return (
    <Reveal delay={delay}>
      <div ref={ref}>
        <div className="font-display font-bold text-volt leading-none text-[clamp(2.2rem,4vw,3.2rem)] tabular-nums">
          {stat.prefix}
          {value}
          {stat.suffix}
        </div>
        <p className="eyebrow text-mist mt-4">{stat.label}</p>
      </div>
    </Reveal>
  );
}

export default function StatsBand({ stats }) {
  return (
    <section className="bg-bg py-12 md:py-16">
      <div className="shell grid grid-cols-1 sm:grid-cols-3 gap-10">
        {stats.map((stat, i) => (
          <Stat key={stat.label} stat={stat} delay={i * 80} />
        ))}
      </div>
    </section>
  );
}
