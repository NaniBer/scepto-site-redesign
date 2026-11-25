import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function ProcessSection({ steps, head = true }) {
  return (
    <section className="bg-paper text-inklight border-t border-linelight py-12 md:py-16">
      <div className="shell">
        {head && <SectionHead tone="light" eyebrow="Process" title="How we work" />}
        <div className={`relative ${head ? "mt-12" : ""}`}>
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-linelight lg:-translate-x-1/2" aria-hidden="true" />
          <ol className="space-y-8 lg:space-y-10">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.num} delay={i * 80}>
                <div className={`relative flex items-center gap-6 lg:gap-0 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <div className="absolute left-0 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-linelight bg-paper font-display text-base font-bold tabular-nums text-amber-ink z-10 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:h-4 lg:w-4 lg:border-4 lg:border-paper lg:bg-volt">
                    <span className="lg:hidden">{step.num}</span>
                  </div>
                  <div className={`min-w-0 w-full pl-16 lg:pl-0 lg:w-1/2 ${i % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                    <div className="card-light p-5 rounded-xl relative overflow-hidden">
                      <span className={`hidden lg:block font-display font-bold text-3xl text-volt/30 absolute top-2 leading-none ${i % 2 === 0 ? "left-3" : "right-3"}`}>{step.num}</span>
                      <h3 className="font-display font-semibold text-lg text-inklight relative">
                        {step.title}
                      </h3>
                      <p className="text-sm font-light text-mistlight mt-1 relative">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
