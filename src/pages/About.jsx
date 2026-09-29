import { useEffect } from "react";
import { Link } from "react-router-dom";
import CountUp from "../components/CountUp";
import Magnetic from "../components/Magnetic";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { useContent } from "../data/ContentContext";

function TrustedByC({ clients }) {
  const { intro, outro, groups } = clients;
  return (
    <section className="bg-paper text-inklight border-t border-linelight py-20 md:py-28">
      <div className="shell">
        <SectionHead
          tone="light"
          eyebrow="Trusted across Ethiopia"
          title="Organizations we serve"
          sub={intro}
        />
        <div className="grid lg:grid-cols-5 gap-6 mt-10">
          {groups.map((g, i) => (
            <Reveal key={g.id} delay={i * 60} className="h-full">
              <div className="flex flex-col h-full">
                <div className="h-[2.5em] flex items-end mb-3 pb-2 border-b border-volt/30">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-volt/80">
                    {g.name}
                  </p>
                </div>
                <ul className="space-y-2.5">
                  {g.clients.map((c) => (
                    <li key={c} className="text-sm font-semibold text-inklight leading-snug">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const {
    contact: CONTACT,
    videoEmbed: VIDEO_EMBED,
    blurb: BLURB,
    aboutParagraphs: ABOUT_PARAGRAPHS,
    aboutMotto: ABOUT_MOTTO,
    sectors: SECTORS,
    process: PROCESS,
    partners: PARTNERS,
    departments: DEPARTMENTS,
    clients: CLIENTS,
  } = useContent();

  useEffect(() => {
    document.title = "About — Scepto Import PLC";
  }, []);

  const FACTS = [
    { num: 11, label: " product lines" },
    { num: (PARTNERS || []).length, label: " principal partners" },
    { num: (DEPARTMENTS || []).length, label: " departments" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-bg pt-36 md:pt-44 pb-16 md:pb-24">
        <div className="glow" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-mist">About us</p>
            <h1
              className="font-display font-bold text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.06] text-ink max-w-3xl mt-5"
              style={{ letterSpacing: "-0.02em" }}
            >
              Energy, water & electromechanical,{" "}
              <span className="text-volt">done right.</span>
            </h1>
            <p className="text-lg font-light text-mist max-w-2xl mt-5">
              {ABOUT_PARAGRAPHS[0]}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg py-16 md:py-24">
        <div className="shell grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <Reveal>
            <div className="rounded-2xl overflow-hidden border border-line aspect-video">
              <iframe
                src={VIDEO_EMBED}
                title="Scepto Import PLC — company video"
                className="w-full h-full border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow text-mist">01 — Who we are</p>
            <h2
              className="font-display font-bold text-[clamp(1.75rem,3.4vw,2.6rem)] text-ink mt-3"
              style={{ letterSpacing: "-0.02em" }}
            >
              A team that knows power, water and solar.
            </h2>
            <div className="mt-6 space-y-4">
              <p className="text-mist font-light leading-relaxed">
                From choosing the right solution to installation and after-sales
                support, our team combines technical knowledge and practical
                experience to help you get the most from your system.
              </p>
              <p className="font-display font-semibold text-volt text-lg tracking-tight pt-2">
                {ABOUT_MOTTO}
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-line flex flex-wrap gap-x-8 gap-y-2">
              {FACTS.map((fact, i) => (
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

      <section className="bg-paper text-inklight py-20 md:py-28">
        <div className="shell">
          <SectionHead
            tone="light"
            eyebrow="02 — Sectors we serve"
            title="Industries we power"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {SECTORS.map((sector, i) => (
              <Reveal key={sector.sector} delay={i * 80} className="h-full">
                <div className="card-light p-6 h-full">
                  <span className="chip-amber">{sector.tag}</span>
                  <h3 className="font-display font-semibold text-lg text-inklight mt-4">
                    {sector.sector}
                  </h3>
                  <p className="text-sm font-light text-mistlight mt-2">
                    {sector.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {CLIENTS && <TrustedByC clients={CLIENTS} />}

      <section className="bg-paper text-inklight border-t border-linelight py-20 md:py-24">
        <div className="shell">
          <SectionHead tone="light" eyebrow="03 — Process" title="How we work" />
          <div className="relative mt-12">
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-linelight lg:-translate-x-1/2" aria-hidden="true" />
            <div className="space-y-10">
              {PROCESS.map((step, i) => (
                <Reveal key={step.num} delay={i * 80}>
                  <div className={`relative flex items-center gap-6 lg:gap-0 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 w-4 h-4 rounded-full bg-volt border-4 border-paper z-10" />
                    <div className={`pl-16 lg:pl-0 lg:w-1/2 ${i % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                      <div className="card-light p-5 rounded-xl relative overflow-hidden">
                        <span className={`font-display font-bold text-3xl text-volt/30 absolute top-2 leading-none ${i % 2 === 0 ? "lg:left-3 left-3" : "right-3"}`}>{step.num}</span>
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
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-inklight border-t border-linelight py-20 md:py-28">
        <div className="shell">
          <SectionHead
            tone="light"
            eyebrow="04 — Principals"
            title="Brands we represent"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {PARTNERS.map((partner, i) => (
              <Reveal key={partner.name} delay={(i % 3) * 80} className="h-full">
                <div className="card-light p-6 h-full flex flex-col relative overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                  {partner.featured && (
                      <span
                        className="absolute left-0 right-0 bottom-0 h-1 bg-volt"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex items-center h-14 mb-4">
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          className="h-12 w-auto max-w-[10rem] object-contain"
                        />
                      ) : (
                        <h3 className="font-display font-bold text-xl text-inklight">
                          {partner.name}
                        </h3>
                      )}
                    </div>
                    <div className="mt-5 mt-auto pt-4 border-t border-linelight flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.08em] text-mistlight">
                        {partner.origin}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
        </div>
      </section>

      <section className="bg-bg py-20 md:py-28">
        <div className="shell grid lg:grid-cols-2 gap-6 items-stretch">
          <Reveal className="h-full">
            <div className="relative rounded-2xl overflow-hidden border border-line h-full min-h-[380px]">
              <img
                src="/images/misc/storefront.jpg"
                alt="Scepto Import PLC showroom storefront at Gorgoreos Roundabout, Addis Ababa"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/40 to-bg/10"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 p-8 md:p-10">
                <p className="eyebrow text-mist">Showroom</p>
                <h3 className="font-display font-bold text-[clamp(1.4rem,2.5vw,1.9rem)] text-ink mt-3">
                  Walk in. See the whole system running.
                </h3>
                <p className="text-mist font-light mt-3 max-w-md">
                  Wollo Sefer, Gorgoreos Roundabout — before Kas Tower. Pumps,
                  generators and power systems on display, with technical staff
                  on hand.
                </p>
                <div className="mt-5 space-y-1">
                  <a
                    href={CONTACT.phoneHref}
                    className="block text-sm font-medium text-volt"
                  >
                    Head office — 0988 88 8855
                  </a>
                  <a
                    href={CONTACT.showroomPhoneHref}
                    className="block text-sm font-medium text-volt"
                  >
                    Showroom — 0944 44 00 00
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150} className="h-full">
            <div
              className="card-dark relative p-8 md:p-10 flex flex-col justify-center h-full"
              style={{ paddingLeft: "calc(2rem + 4px)" }}
            >
              <span
                className="absolute left-0 top-8 bottom-8 w-1 bg-volt rounded-full"
                aria-hidden="true"
              />
              <span
                className="font-display text-volt text-7xl leading-none"
                aria-hidden="true"
              >
                “
              </span>
              <blockquote className="font-display font-semibold text-[clamp(1.3rem,2.4vw,1.8rem)] leading-snug text-ink mt-2">
                We strive to provide an incredible product backed by incredible
                after-sales customer service.
              </blockquote>
              <cite className="not-italic text-sm font-light text-mist mt-6 block">
                — Scepto Import PLC
              </cite>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg text-ink py-20 md:py-28 relative overflow-hidden">
        <div className="shell">
          <SectionHead
            eyebrow="05 — Organization"
            title="Departments"
          />
          <div className="mt-12 flex items-center justify-center">
              <div className="relative w-full max-w-[680px] aspect-square">
                <div
                  className="absolute inset-[8%] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(247,181,0,0.12) 0%, rgba(47,128,255,0.06) 40%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-[18%] rounded-full border border-volt/20"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-[4%] rounded-full border border-line/40"
                  aria-hidden="true"
                />
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  {DEPARTMENTS.map((dept, i) => {
                    const angle =
                      (i / DEPARTMENTS.length) * 2 * Math.PI - Math.PI / 2;
                    const x = 50 + Math.cos(angle) * 42;
                    const y = 50 + Math.sin(angle) * 42;
                    return (
                      <line
                        key={dept.num}
                        x1="50"
                        y1="50"
                        x2={x}
                        y2={y}
                        stroke={i % 2 === 0 ? "rgba(247,181,0,0.4)" : "rgba(47,128,255,0.35)"}
                        strokeWidth="0.5"
                        strokeDasharray="1.5 1.5"
                      />
                    );
                  })}
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center">
                  <div
                    className="w-44 h-44 md:w-56 md:h-56 rounded-full flex items-center justify-center shadow-2xl p-6 md:p-8"
                    style={{
                      background:
                        "linear-gradient(135deg, #f7b500 0%, #ffc21f 50%, #f7b500 100%)",
                      boxShadow: "0 0 40px rgba(247,181,0,0.3)",
                    }}
                  >
                    <img
                      src="/images/scepto-logo.png"
                      alt="Scepto Import PLC"
                      className="w-full h-auto brightness-0 invert"
                    />
                  </div>
                </div>
                {DEPARTMENTS.map((dept, i) => {
                  const angle =
                    (i / DEPARTMENTS.length) * 2 * Math.PI - Math.PI / 2;
                  const radius = 42;
                  const x = 50 + Math.cos(angle) * radius;
                  const y = 50 + Math.sin(angle) * radius;
                  const accent = i % 2 === 0 ? "volt" : "arc";
                  return (
                    <div
                      key={dept.num}
                      className="absolute -translate-x-1/2 -translate-y-1/2 text-center z-10"
                      style={{ left: `${x}%`, top: `${y}%`, width: "30%" }}
                    >
                      <div
                        className="rounded-xl p-3 md:p-4 hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden backdrop-blur"
                        style={{
                          background:
                            accent === "volt"
                              ? "linear-gradient(135deg, rgba(247,181,0,0.12), rgba(247,181,0,0.04))"
                              : "linear-gradient(135deg, rgba(47,128,255,0.12), rgba(47,128,255,0.04))",
                          border: `1px solid ${accent === "volt" ? "rgba(247,181,0,0.35)" : "rgba(47,128,255,0.3)"}`,
                          boxShadow: `0 4px 20px ${accent === "volt" ? "rgba(247,181,0,0.08)" : "rgba(47,128,255,0.08)"}`,
                        }}
                      >
                        <span
                          className="font-display font-bold text-lg md:text-xl block leading-none mb-1"
                          style={{ color: accent === "volt" ? "#f7b500" : "#2f80ff" }}
                        >
                          {dept.num}
                        </span>
                        <h3 className="font-display font-semibold text-[11px] md:text-sm text-ink mt-1 leading-tight">
                          {dept.name}
                        </h3>
                        <span
                          className="absolute bottom-0 left-0 right-0 h-1"
                          style={{
                            background:
                              accent === "volt"
                                ? "linear-gradient(90deg, #f7b500, transparent)"
                                : "linear-gradient(90deg, #2f80ff, transparent)",
                          }}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
        </div>
      </section>

      <section className="bg-volt">
        <div className="shell py-16 md:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-inklight/60">
              Get a quote today
            </p>
            <h2
              className="font-display font-bold text-inklight leading-[1.05] text-[clamp(1.9rem,4vw,3rem)] mt-3"
              style={{ letterSpacing: "-0.02em" }}
            >
              Let's power your <br /> next project.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Magnetic>
              <Link to="/contact" className="btn-navy">
                Get a quote <span className="btn-arrow">→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-navy"
              >
                WhatsApp us
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}
