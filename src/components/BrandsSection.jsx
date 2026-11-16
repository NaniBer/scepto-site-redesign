import LogoImage from "./LogoImage.jsx";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function BrandsSection({ partners = [] }) {
  return (
    <section className="bg-paper text-inklight border-t border-linelight py-12 md:py-16">
      <div className="shell">
        <SectionHead tone="light" eyebrow="Principals" title="Brands we represent" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {partners.map((partner, i) => (
            <Reveal key={partner.name} delay={(i % 3) * 80} className="h-full">
              <Link
                to={`/products?brand=${encodeURIComponent(partner.name)}`}
                aria-label={`${partner.name} — view products`}
                className="card-light p-6 h-full flex flex-col relative overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center h-[4.5rem] mb-3">
                  {partner.logo ? (
                    <LogoImage src={partner.logo} alt={`${partner.name} logo`} area={8000} maxW={190} maxH={68} />
                  ) : (
                    <h3 className="font-display font-bold text-xl text-inklight">{partner.name}</h3>
                  )}
                </div>
                <div className="mt-5 mt-auto pt-4 border-t border-linelight flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.08em] text-mistlight">{partner.origin}</span>
                  <span className="card-cta text-sm font-semibold text-inklight">
                    View products <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
