import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function ClientsSection({ clients }) {
  const { intro, groups } = clients;
  return (
    <section className="bg-paper text-inklight border-t border-linelight py-12 md:py-16">
      <div className="shell">
        <SectionHead
          tone="light"
          eyebrow="Trusted across Ethiopia"
          title="Organizations we serve"
          sub={intro}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-12">
          {groups.map((group, i) => (
            <Reveal key={group.id} delay={i * 70} className="h-full">
              <div className="client-group card-light h-full p-5 flex flex-col">
                <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-linelight">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber-ink">{group.name}</p>
                  <span className="font-display font-bold text-2xl leading-none text-volt/50 tabular-nums">
                    {String(group.clients.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {group.clients.map((client) => (
                    <li key={client} className="flex items-start gap-2.5 text-sm font-semibold text-inklight leading-snug">
                      <span aria-hidden="true" className="w-1.5 h-1.5 mt-1.5 bg-volt rotate-45 shrink-0" />
                      {client}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
