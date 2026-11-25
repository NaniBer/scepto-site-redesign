import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function MissionVision({ whatWeDo, mission, vision, values }) {
  return (
    <section className="bg-paper text-inklight py-12 md:py-16">
      <div className="shell">
        <SectionHead tone="light" eyebrow="What drives us" title="Mission, vision and values" sub={whatWeDo} />
        <div className="grid md:grid-cols-2 gap-5 mt-10">
          {[
            { label: "Our mission", text: mission },
            { label: "Our vision", text: vision },
          ].map((item, i) => (
            <Reveal key={item.label} delay={i * 100} className="h-full">
              <div className="card-light h-full p-7 md:p-9">
                <span className="block w-10 h-1 bg-volt rounded-full" aria-hidden="true" />
                <p className="eyebrow text-amber-ink mt-5">{item.label}</p>
                <p className="font-display font-semibold text-xl md:text-2xl leading-snug text-inklight mt-3">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
          {values.map((value, i) => (
            <li key={value.title}>
              <Reveal delay={i * 80} className="h-full">
                <div className="card-light h-full p-6">
                  <span className="sector-icon w-11 h-11 rounded-xl bg-volt/15 text-amber-ink flex items-center justify-center font-display font-bold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-inklight mt-5">{value.title}</h3>
                  <p className="text-sm font-light text-mistlight mt-2">{value.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
