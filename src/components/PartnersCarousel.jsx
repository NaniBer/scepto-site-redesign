import LogoImage from "./LogoImage.jsx";
import SectionHead from "./SectionHead";
import useInView from "./useInView";

export default function PartnersCarousel({ partners = [] }) {
  const [ref, shown] = useInView(0.2);
  if (!partners.length) return null;

  return (
    <section ref={ref} className={`bg-white text-inklight py-12 md:py-16 ${shown ? "is-shown" : ""}`}>
      <div className="shell">
        <SectionHead
          tone="light"
          align="center"
          title="Our trusted partners"
          sub={<span className="font-bold">The manufacturers behind the equipment we supply, install and support.</span>}
        />
      </div>
      <div
        className="marquee partner-marquee mt-12 md:mt-14"
        role="group"
        aria-label="Partner and supplier logos"
      >
        <div className="partner-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center" aria-hidden={half === 1 || undefined}>
              {[0, 1].map((copy) =>
                partners.map((partner) => (
                  <div
                    key={`${copy}-${partner.name}`}
                    className="partner-item flex items-center justify-center w-36 md:w-44 h-14 md:h-16 mx-4 md:mx-6 shrink-0"
                  >
                    {partner.logo ? (
                      <LogoImage
                        src={partner.logo}
                        alt={half === 0 && copy === 0 ? partner.name : ""}
                        loading="lazy"
                        draggable="false"
                        area={7200}
                        maxW={172}
                        maxH={64}
                        className="partner-logo"
                      />
                    ) : (
                      <span className="font-display font-semibold text-mistlight">{partner.name}</span>
                    )}
                  </div>
                ))
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
