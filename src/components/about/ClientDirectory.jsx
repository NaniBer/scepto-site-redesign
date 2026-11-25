import { useState } from "react";
import Reveal from "../Reveal";

const LOGO_MODULES = import.meta.glob("../../assets/clients/*.{png,jpg,jpeg,svg,webp}", { eager: true, import: "default" });
const LOGOS = Object.fromEntries(
  Object.entries(LOGO_MODULES).map(([path, url]) => [path.split("/").pop().replace(/\.[^.]+$/, ""), url]),
);

const SKIP = new Set(["of", "for", "and", "the", "with", "in", "&"]);

export function monogram(name) {
  const abbreviation = name.match(/\(([A-Za-z]{2,6})\)/)?.[1];
  if (abbreviation) return abbreviation.toUpperCase();
  const words = name.replace(/\s*\([^)]*\)/, "").split(/\s+/).filter(Boolean);
  const acronym = words.find((word) => word.length >= 3 && word === word.toUpperCase() && /^[A-Z]+$/.test(word));
  if (acronym) return acronym.slice(0, 5);
  const initials = words
    .filter((word) => !SKIP.has(word.toLowerCase()) && !word.includes("."))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase());
  if (initials.length === 1) return words[0].slice(0, 2).toUpperCase();
  return initials.join("");
}

export function displayName(name) {
  return name.replace(/\s*\([^)]*\)/, "").trim();
}

export function slugify(name) {
  return displayName(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function logoFor(name) {
  const abbreviation = name.match(/\(([A-Za-z]{2,6})\)/)?.[1]?.toLowerCase();
  return LOGOS[slugify(name)] || (abbreviation && LOGOS[abbreviation]) || null;
}

function Pill({ active, onClick, children, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full px-5 min-h-11 inline-flex items-center gap-2 text-sm font-medium border transition-colors ${
        active ? "bg-inklight text-ink border-inklight" : "bg-white text-inklight border-linelight hover:border-volt"
      }`}
    >
      {children}
      <span className={`text-xs tabular-nums ${active ? "text-volt" : "text-mistlight"}`}>{count}</span>
    </button>
  );
}

export default function ClientDirectory({ groups }) {
  const [activeId, setActiveId] = useState("all");
  const all = groups.flatMap((group) => group.clients);
  const visible = activeId === "all" ? all : groups.find((group) => group.id === activeId)?.clients || [];

  return (
    <section className="bg-white text-inklight py-12 md:py-16">
      <div className="shell">
        <div className="flex gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar pb-2" role="group" aria-label="Filter by sector">
          <Pill active={activeId === "all"} onClick={() => setActiveId("all")} count={all.length}>
            All organizations
          </Pill>
          {groups.map((group) => (
            <Pill key={group.id} active={activeId === group.id} onClick={() => setActiveId(group.id)} count={group.clients.length}>
              {group.name}
            </Pill>
          ))}
        </div>

        <ul key={activeId} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {visible.map((name, i) => (
            <li key={name} className="client-pop" style={{ "--i": i }}>
              <div className="client-row group flex items-center gap-4 rounded-2xl border border-linelight bg-white p-4 h-full">
                {logoFor(name) ? (
                  <span className="w-24 h-14 p-1.5 rounded-xl bg-white border border-linelight flex items-center justify-center shrink-0">
                    <img src={logoFor(name)} alt={displayName(name)} loading="lazy" className="max-w-full max-h-full object-contain" />
                  </span>
                ) : (
                  <span className="client-badge font-display font-bold tabular-nums min-w-14 h-14 px-2 rounded-xl flex items-center justify-center shrink-0 text-sm tracking-wide">
                    {monogram(name)}
                  </span>
                )}
                <span className="font-display font-semibold text-[15px] leading-snug text-inklight">{displayName(name)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
