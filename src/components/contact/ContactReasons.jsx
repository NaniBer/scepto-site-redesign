import Reveal from "../Reveal";
import SectionHead from "../SectionHead";
import { BoxIcon, HandshakeIcon, QuoteIcon } from "./ContactIcons";

export const TOPICS = {
  inquiry: {
    title: "Product inquiries",
    desc: "Ask about specifications, availability and the right system for your site.",
    subject: "Product inquiry",
    message: "Hello Scepto team, I would like to know more about your products. ",
    icon: <BoxIcon />,
  },
  quotation: {
    title: "Quotations",
    desc: "Tell us what you need to run, pump or protect and we will send a quotation.",
    subject: "Quotation request",
    message: "Hello Scepto team, please send me a quotation for the following: ",
    icon: <QuoteIcon />,
  },
  partnership: {
    title: "Business partnerships",
    desc: "Suppliers, manufacturers and contractors: let us explore working together.",
    subject: "Business partnership",
    message: "Hello Scepto team, I would like to discuss a business partnership. ",
    icon: <HandshakeIcon />,
  },
};

export default function ContactReasons({ onSelect }) {
  return (
    <section className="bg-bg text-ink py-12 md:py-16">
      <div className="shell">
        <SectionHead eyebrow="How can we help?" title="Contact us for inquiries, quotations and partnerships" />
        <ul className="grid md:grid-cols-3 gap-5 mt-10">
          {Object.entries(TOPICS).map(([key, topic], i) => (
            <li key={key}>
              <Reveal delay={i * 90} className="h-full">
                <button type="button" onClick={() => onSelect(key)} className="card-dark about-tile group h-full w-full p-6 text-left flex flex-col">
                  <span className="contact-icon w-12 h-12 rounded-xl bg-volt/10 border border-volt/30 text-volt flex items-center justify-center">
                    {topic.icon}
                  </span>
                  <h3 className="font-display font-semibold text-xl text-ink mt-5">{topic.title}</h3>
                  <p className="text-sm font-light text-mist mt-2 flex-1">{topic.desc}</p>
                  <span className="card-cta mt-5 text-ink">
                    Get in touch <span className="btn-arrow">→</span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
