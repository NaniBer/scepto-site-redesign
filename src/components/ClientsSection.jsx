import { displayName, monogram } from "./about/ClientDirectory";
import SectionHead from "./SectionHead";
import useInView from "./useInView";

const MIN_ITEMS = 8;
const MIN_ROW = 3;

function buildRows(groups) {
  return groups.reduce((rows, group) => {
    const last = rows[rows.length - 1];
    if (last && group.clients.length < MIN_ROW) {
      last.name = `${last.name} / ${group.name}`;
      last.clients = [...last.clients, ...group.clients];
    } else {
      rows.push({ id: group.id, name: group.name, clients: [...group.clients] });
    }
    return rows;
  }, []);
}

function ClientPill({ name }) {
  return (
    <li className="client-pill flex items-center gap-3 rounded-full border border-line bg-surface pl-2 pr-6 py-2 shrink-0">
      <span className="client-pill-badge min-w-10 h-10 px-2 rounded-full bg-volt text-bg text-xs font-display font-bold tracking-wide flex items-center justify-center">
        {monogram(name)}
      </span>
      <span className="text-sm font-medium text-ink whitespace-nowrap">{displayName(name)}</span>
    </li>
  );
}

function ClientRow({ group, index }) {
  const repeats = Math.max(1, Math.ceil(MIN_ITEMS / group.clients.length));
  const items = Array.from({ length: repeats }, () => group.clients).flat();
  const speed = Math.max(34, items.length * 4.2);

  return (
    <div className="client-row-wrap">
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-volt">{group.name}</p>
        <span className="font-display font-bold text-xl leading-none text-mist/60 tabular-nums">
          {String(group.clients.length).padStart(2, "0")}
        </span>
      </div>
      <div className="marquee client-marquee" role="group" aria-label={`${group.name}: ${group.clients.join(", ")}`}>
        <div
          className="client-track"
          style={{ "--dur": `${speed}s`, animationDirection: index % 2 ? "reverse" : "normal" }}
        >
          {[0, 1].map((half) => (
            <ul key={half} className="flex gap-3 pr-3" aria-hidden={half === 1 || undefined}>
              {items.map((name, i) => (
                <ClientPill key={`${half}-${i}-${name}`} name={name} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ClientsSection({ clients }) {
  const [ref, shown] = useInView(0.15);
  return (
    <section ref={ref} className={`bg-bg text-ink border-t border-line py-12 md:py-16 ${shown ? "is-shown" : ""}`}>
      <div className="shell">
        <SectionHead eyebrow="Trusted across Ethiopia" title="Organizations we serve" />
        <div className="mt-10 space-y-8">
          {buildRows(clients.groups).map((group, i) => (
            <ClientRow key={group.id} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
