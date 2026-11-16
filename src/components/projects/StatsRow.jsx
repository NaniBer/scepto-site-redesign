import CountUp from "../CountUp";
import Reveal from "../Reveal";

export default function StatsRow({ stats }) {
  return (
    <section className="bg-bg pb-12 md:pb-16 border-t border-line">
      <div className="shell pt-8 md:pt-10 flex flex-wrap gap-x-12 gap-y-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <span className="text-volt font-display font-bold text-4xl md:text-5xl">
              <CountUp value={s.num} delay={i * 120} />
            </span>
            <span className="text-sm font-light text-mist">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
