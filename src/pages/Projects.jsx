import { useEffect } from "react";
import { Link } from "react-router-dom";
import CountUp from "../components/CountUp";
import Magnetic from "../components/Magnetic";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { useContent } from "../data/ContentContext";

const CAPABILITY_ICONS = [
  "M3 7l9-4 9 4-9 4-9-4zM3 12l9 4 9-4M3 17l9 4 9-4",
  "M20 7l-8-4-8 4 8 4 8-4zM4 7v10l8 4 8-4V7M12 11v10",
  "M12 2v20M2 12h20M5 5l14 14M19 5L5 19",
  "M14.7 6.3a4 4 0 015.6 5.6l-8 8a4 4 0 01-5.6-5.6l8-8zM12 8l4 4",
  "M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "M10.3 3.2l1.4 3.2 3.4.4-2.5 2.3.7 3.4-3-1.6-3 1.6.7-3.4L4.5 6.8l3.4-.4 1.4-3.2z",
];

function CapIcon({ index }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d={CAPABILITY_ICONS[index % CAPABILITY_ICONS.length]} />
    </svg>
  );
}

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

function CTABand({ contact }) {
  return (
    <section className="bg-volt">
      <div className="shell py-16 md:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-inklight/60">
            Get a quote today
          </p>
          <h2
            className="font-display font-bold text-inklight leading-[1.05] text-[clamp(1.9rem,4vw,3rem)] mt-3"
            style={{ letterSpacing: "-0.02em" }}
          >
            Let's power your <br /> next project.
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Magnetic>
            <Link to="/contact" className="btn-navy">
              Get a quote <span className="btn-arrow">&rarr;</span>
            </Link>
          </Magnetic>
          <Magnetic>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-navy"
            >
              WhatsApp us
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

export default function Projects() {
  const { projects: PROJECTS, contact: CONTACT } = useContent();

  useEffect(() => {
    document.title = "Projects — Scepto Import PLC";
  }, []);

  if (!PROJECTS) return null;

  const { intro, capabilities, sectors } = PROJECTS;
  const totalProjects = sectors.reduce((acc, s) => acc + s.projects.length, 0);
  const stats = [
    { num: totalProjects, label: " Projects delivered" },
    { num: sectors.length, label: " Sectors served" },
    { num: 2013, label: " Since" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-bg pt-36 md:pt-44 pb-16 md:pb-24">
        <div className="glow" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-mist">Projects</p>
            <h1
              className="font-display font-bold text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.06] text-ink max-w-3xl mt-5"
              style={{ letterSpacing: "-0.02em" }}
            >
              Turnkey power solutions, <span className="text-volt">end to end.</span>
            </h1>
            <p className="text-lg font-light text-mist max-w-2xl mt-5 leading-relaxed">
              {intro}
            </p>
            <div className="divider-volt mt-7" />
          </Reveal>
        </div>
      </section>

      <section className="bg-bg pb-16 md:pb-20">
        <div className="shell">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {capabilities.map((cap, i) => (
              <Reveal key={cap.label} delay={i * 60}>
                <div className="card-dark p-4 flex flex-col items-start gap-2 hover:border-volt/40 transition-colors duration-200">
                  <span className="w-9 h-9 rounded-lg bg-volt/10 border border-volt/30 text-volt flex items-center justify-center">
                    <CapIcon index={i} />
                  </span>
                  <h4 className="font-display font-semibold text-sm text-ink leading-tight">{cap.label}</h4>
                  <p className="text-[11px] font-light text-mist leading-snug">{cap.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg pb-16 md:pb-24 border-t border-line">
        <div className="shell pt-12 md:pt-16 flex flex-wrap gap-x-12 gap-y-6">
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

      {sectors.map((sector, si) => {
        const dark = si % 2 === 0;
        return (
          <section key={sector.id} className={dark ? "bg-bg text-ink" : "bg-paper text-inklight"}>
            <div className="shell py-16 md:py-24">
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
      })}

      <CTABand contact={CONTACT} />
    </>
  );
}