import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";
import { ABOUT_TILE_COPY } from "../../data/aboutContent.js";

export default function AboutLinks({ items, exclude, title = "Explore more about Scepto" }) {
  const visible = items.filter((item) => item.to !== exclude);
  return (
    <section className="bg-bg text-ink py-12 md:py-16">
      <div className="shell">
        <SectionHead eyebrow="About Scepto" title={title} />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {visible.map((item, i) => (
            <li key={item.to}>
              <Reveal delay={i * 70} className="h-full">
                <Link to={item.to} className="card-dark about-tile group h-full p-6 flex flex-col">
                  <span className="font-display font-bold text-3xl text-volt/40 tabular-nums leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-semibold text-xl text-ink mt-4">{item.label}</h3>
                  <p className="text-sm font-light text-mist mt-2 flex-1">{ABOUT_TILE_COPY[item.to]}</p>
                  <span className="card-cta mt-5 text-ink">
                    Explore <span className="btn-arrow">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
