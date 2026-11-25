import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";
import useInView from "./useInView";
import useParallax from "./useParallax";
import { useContent } from "../data/ContentContext";
import { SITE_IMAGE_DEFAULTS } from "../data/site-images.js";

const ICONS = {
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.1L3.5 17.2a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.1-.5-.5-2.1 2.4-2.4z",
  shield: "M12 3l7 3v5c0 4.4-2.9 8.2-7 9.5C7.9 19.2 5 15.4 5 11V6l7-3zm-3 8.5l2.2 2.2L15.5 9.4",
  layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5m-18 4l9 5 9-5",
};

const WHY_ROWS = [
  {
    icon: "wrench",
    title: "Our own technicians",
    sub: "Installation, commissioning and service handled in-house — spares held in Addis Ababa.",
  },
  {
    icon: "shield",
    title: "QC tested",
    sub: "Every product is quality-checked before dispatch.",
  },
  {
    icon: "layers",
    title: "One supplier, one roof",
    sub: "From deep-well pumps to data-centre UPS systems — one supplier, one contract.",
  },
];

export default function WhyScepto() {
  const { contact, images, foundedYear } = useContent();
  const [ref, shown] = useInView(0.2);
  const imgRef = useParallax(0.07);

  return (
    <section ref={ref} className={`bg-white text-inklight py-12 md:py-16 overflow-hidden ${shown ? "is-shown" : ""}`}>
      <div className="shell grid lg:grid-cols-[1.02fr_0.98fr] gap-14 lg:gap-20 items-center">
        <div className="relative pb-8 pl-8 md:pb-12 md:pl-12 lg:pl-0 lg:pb-12">
          <div
            aria-hidden="true"
            className="reveal-left absolute left-0 bottom-0 w-[78%] h-[72%] bg-volt lg:-left-6 lg:w-[80%]"
          />
          <div className="reveal-zoom relative overflow-hidden bg-surface" style={{ "--d": "150ms" }}>
            <img
              src={images?.homeShowroom || SITE_IMAGE_DEFAULTS.homeShowroom}
              alt="Scepto Import PLC showroom at Wollo Sefer, Addis Ababa"
              loading="lazy"
              ref={imgRef}
              className="w-full aspect-[4/3] object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/10 to-transparent" />
            <div className="absolute bottom-0 p-6 md:p-7">
              <p className="eyebrow text-mist">Showroom</p>
              <p className="text-sm font-light text-ink/90 mt-2">
                Wollo Sefer, Addis Ababa — the whole system, running.
              </p>
              <div className="mt-2 space-y-1">
                <a href={contact.phoneHref} className="text-volt text-sm font-medium block py-1.5">
                  {contact.phone}
                </a>
                <a href={contact.showroomPhoneHref} className="text-volt text-sm font-medium block py-1.5">
                  {contact.showroomPhone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="reveal-left text-xs font-semibold uppercase tracking-[0.16em] text-amber-ink">
            We sell it, install it and stand behind it.
          </p>
          <h2
            className="reveal-left font-display font-bold text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] mt-4 text-balance"
            style={{ letterSpacing: "-0.02em", "--d": "100ms" }}
          >
            Why choose Scepto
          </h2>
          <p className="reveal-left text-mistlight font-light leading-relaxed mt-5 max-w-lg" style={{ "--d": "200ms" }}>
            Since {foundedYear || 2013}, Scepto Import PLC has supplied energy, water and electromechanical
            equipment across Ethiopia — and kept it running after the sale.
          </p>
          <ul className="mt-9 space-y-6">
            {WHY_ROWS.map((row, i) => (
              <li
                key={row.title}
                className="why-item reveal-up flex items-start gap-5"
                style={{ "--d": `${340 + i * 160}ms` }}
              >
                <span className="why-icon w-12 h-12 rounded-xl bg-volt/15 text-amber-ink flex items-center justify-center shrink-0">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={ICONS[row.icon]} />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display font-semibold text-lg">{row.title}</h3>
                  <p className="text-sm font-light text-mistlight mt-1 leading-relaxed">{row.sub}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="reveal-up mt-10" style={{ "--d": "840ms" }}>
            <Magnetic>
              <Link to="/contact" className="btn-volt">
                Talk to our team <span className="btn-arrow">→</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
