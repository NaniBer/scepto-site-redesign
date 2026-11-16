import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function SectorsSection({ sectors }) {
  return (
    <section className="bg-paper text-inklight py-12 md:py-16">
      <div className="shell">
        <SectionHead
          tone="light"
          eyebrow="02 — Sectors we serve"
          title="Industries we power"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {sectors.map((sector, i) => (
            <Reveal key={sector.sector} delay={i * 80} className="h-full">
              <div className="card-light p-6 h-full">
                <div className="flex items-center justify-between">
                  <span className="sector-icon w-11 h-11 rounded-xl bg-volt/15 text-amber-ink flex items-center justify-center font-display font-bold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="chip-amber">{sector.tag}</span>
                </div>
                <h3 className="font-display font-semibold text-lg text-inklight mt-5">
                  {sector.sector}
                </h3>
                <p className="text-sm font-light text-mistlight mt-2">
                  {sector.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
