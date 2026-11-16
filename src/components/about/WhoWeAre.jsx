import CountUp from "../CountUp";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function WhoWeAre({ videoEmbed, motto, facts }) {
  return (
    <section className="bg-bg py-12 md:py-16">
      <div className="shell grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <Reveal>
          <div className="rounded-2xl overflow-hidden border border-line aspect-video">
            <iframe
              src={videoEmbed}
              title="Scepto Import PLC — company video"
              className="w-full h-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <SectionHead eyebrow="01 — Who we are" title="A team that knows power, water and solar." />
          <div className="mt-6 space-y-4">
            <p className="text-mist font-light leading-relaxed">
              From choosing the right solution to installation and after-sales
              support, our team combines technical knowledge and practical
              experience to help you get the most from your system.
            </p>
            <p className="font-display font-semibold text-volt text-lg tracking-tight pt-2">
              {motto}
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-line flex flex-wrap gap-x-8 gap-y-2">
            {facts.map((fact, i) => (
              <div key={fact.label}>
                <span className="text-volt font-display font-bold">
                  <CountUp value={fact.num} delay={i * 120} />
                </span>
                <span className="text-sm font-light text-mist">
                  {fact.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
