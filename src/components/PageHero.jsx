import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function PageHero({ crumbs = [], eyebrow, title, lead, children }) {
  return (
    <section className="relative overflow-hidden bg-bg pt-28 md:pt-32 pb-10 md:pb-14">
      <div className="glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="shell">
        <Reveal>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-mist mb-6">
              {crumbs.map((crumb, i) => (
                <span key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {crumb.to ? (
                    <Link to={crumb.to} className="inline-block py-2 hover:text-volt transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink/80" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <p className="eyebrow text-mist">{eyebrow}</p>}
          <h1
            className="font-display font-bold text-ink text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.06] max-w-3xl mt-5"
            style={{ letterSpacing: "-0.02em" }}
          >
            {title}
          </h1>
          {lead && <p className="text-lg font-light text-mist max-w-2xl mt-5 leading-relaxed">{lead}</p>}
          {children}
          <div className="divider-volt mt-7" />
        </Reveal>
      </div>
    </section>
  );
}
