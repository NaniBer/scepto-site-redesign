import Reveal from "../Reveal";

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

export default function CapabilitiesGrid({ capabilities }) {
  return (
    <section className="bg-bg pb-10 md:pb-12">
      <div className="shell">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.label} delay={i * 60}>
              <div className="card-dark p-4 flex flex-col items-start gap-2 hover:border-volt/40 transition-colors duration-200">
                <span className="cap-icon w-9 h-9 rounded-lg bg-volt/10 border border-volt/30 text-volt flex items-center justify-center">
                  <CapIcon index={i} />
                </span>
                <h2 className="font-display font-semibold text-sm text-ink leading-tight">{cap.label}</h2>
                <p className="text-[11px] font-light text-mist leading-snug">{cap.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
