import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function Diamond() {
  return <span aria-hidden="true" className="w-1.5 h-1.5 bg-volt rotate-45 shrink-0" />;
}

function LocationPin({ location, tone }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-light ${tone === "dark" ? "text-mist" : "text-mistlight"}`}>
      <PinIcon />
      {location}
    </span>
  );
}

function ItemList({ items, tone }) {
  const text = tone === "dark" ? "text-mist" : "text-mistlight";
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it.name} className="flex items-center gap-2.5">
          <Diamond />
          <span className={`text-sm font-light ${text} flex-1`}>{it.name}</span>
          <span className={`text-xs font-medium ${tone === "dark" ? "text-volt" : "text-amber-ink"} tabular-nums`}>
            {it.qty} {it.unit}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectSector({ sector, index: si }) {
  const dark = si % 2 === 0;
  return (
    <section className={dark ? "bg-bg text-ink" : "bg-paper text-inklight"}>
      <div className="shell py-12 md:py-16">
        <SectionHead
          tone={dark ? "dark" : "light"}
          eyebrow={`0${si + 1} — ${sector.name}`}
          title={sector.name}
          sub={sector.desc}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {sector.projects.map((p, pi) => (
            <Reveal key={p.id} delay={pi * 80} className="h-full">
              <div
                className={`group relative h-full p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-1 ${
                  dark
                    ? "bg-surface border-line hover:border-volt/40 hover:shadow-xl"
                    : "bg-card border-linelight hover:shadow-xl"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className={dark ? "chip-volt" : "chip-amber"}>{p.scope}</span>
                </div>
                <h3 className={`font-display font-semibold text-lg leading-tight ${dark ? "text-ink" : "text-inklight"}`}>
                  {p.title}
                </h3>
                <p className={`text-sm font-medium mt-1.5 ${dark ? "text-volt" : "text-arc"}`}>
                  {p.client}
                </p>
                <div className="mt-2">
                  <LocationPin location={p.location} tone={dark ? "dark" : "light"} />
                </div>
                <p className={`text-sm font-light mt-4 leading-relaxed ${dark ? "text-mist" : "text-mistlight"}`}>
                  {p.summary}
                </p>
                <div className={`mt-5 pt-4 border-t ${dark ? "border-line" : "border-linelight"}`}>
                  <p className={`text-[11px] font-medium uppercase tracking-[0.14em] mb-3 ${dark ? "text-mist/70" : "text-mistlight/70"}`}>
                    Equipment supplied
                  </p>
                  <ItemList items={p.items} tone={dark ? "dark" : "light"} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
