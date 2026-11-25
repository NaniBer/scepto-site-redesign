import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";
import useInView from "./useInView";
import { useContent } from "../data/ContentContext";

export default function CtaBand({
  title = "Let's power your next project.",
  text = "Tell us what you need to run, pump or protect — we will recommend, supply and install the right system.",
}) {
  const { contact } = useContent();
  const [ref, shown] = useInView(0.3);
  return (
    <section ref={ref} className={`cta-band ${shown ? "is-shown" : ""}`}>
      <span className="orb orb-a" aria-hidden="true" />
      <span className="orb orb-b" aria-hidden="true" />
      <div className="shell relative py-14 md:py-20 text-center flex flex-col items-center">
        <p className="reveal-up eyebrow text-sm md:text-base font-bold text-ink">Request a quote today</p>
        <h2
          className="reveal-up font-display font-bold text-ink leading-[1.08] text-[clamp(1.6rem,3.4vw,2.5rem)] mt-4 max-w-3xl text-balance"
          style={{ letterSpacing: "-0.02em", "--d": "100ms" }}
        >
          {title}
        </h2>
        <p
          className="reveal-up text-base md:text-lg font-light text-mist max-w-xl mt-5 leading-relaxed"
          style={{ "--d": "200ms" }}
        >
          {text}
        </p>
        <div className="reveal-up mt-9 flex flex-col sm:flex-row gap-3" style={{ "--d": "320ms" }}>
          <Magnetic>
            <Link to="/contact" className="btn-volt btn-pulse">
              Request a quote <span className="btn-arrow">→</span>
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              WhatsApp us
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
