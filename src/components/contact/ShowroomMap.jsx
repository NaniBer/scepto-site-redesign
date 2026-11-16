import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function ShowroomMap({ contact: CONTACT }) {
  return (
    <section className="bg-deep">
      <div className="shell py-12 md:py-16">
        <SectionHead eyebrow="Find us" title="Visit our showroom" />
        <Reveal delay={120}>
          <div className="mt-8 rounded-2xl overflow-hidden border border-line aspect-[16/9] md:aspect-[21/9] bg-surface">
            <iframe
              title="Scepto Import PLC on the map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.showroom || CONTACT.office)}&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5">
            Open in Google Maps <span className="btn-arrow">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
