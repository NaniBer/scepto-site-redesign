import Magnetic from "../Magnetic";
import Reveal from "../Reveal";
import { SOCIALS } from "../../data/content";

export default function ContactDetails({ contact: CONTACT }) {
  return (
    <div className="lg:col-span-5 flex flex-col gap-5">
      <Reveal delay={80}>
        <div className="card-dark p-6">
          <p className="eyebrow text-mist">Head office</p>
          <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer" className="block text-sm font-light text-mist leading-relaxed mt-4 hover:text-volt py-1.5">
            {CONTACT.office}
          </a>
          <div className="mt-4 space-y-2 text-sm">
            <a
              href={CONTACT.phoneHref}
              className="block text-ink hover:text-volt transition-colors py-1.5"
            >
              {CONTACT.phone}
            </a>
            {CONTACT.landline && <a href={CONTACT.landlineHref} className="block text-ink hover:text-volt transition-colors py-1.5">{CONTACT.landline}</a>}
            <a
              href={CONTACT.emailHref}
              className="block text-ink hover:text-volt transition-colors py-1.5"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Reveal>
      <Reveal delay={140}>
        <div className="card-dark p-6">
          <p className="eyebrow text-mist">Showroom</p>
          <a
            href={CONTACT.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm font-light text-mist leading-relaxed mt-4 hover:text-volt transition-colors py-1.5"
          >
            {CONTACT.showroom}
          </a>
          <p className="text-xs font-light text-mist/80 mt-3">
            Walk-in support, product demos and technical advice.
          </p>
          <a
            href={CONTACT.showroomPhoneHref}
            className="block text-sm text-volt font-medium mt-4 py-1.5"
          >
            0944 44 00 00
          </a>
        </div>
      </Reveal>
      <Reveal delay={200}>
        <div className="card-dark p-6 md:p-7">
          <p className="eyebrow text-mist">Fast response</p>
          <h3 className="font-display font-semibold text-lg text-ink mt-3">
            Chat with us on WhatsApp
          </h3>
          <p className="text-sm font-light text-mist mt-2">
            Send your specs, photos or site details — a sales engineer
            replies directly.
          </p>
          <Magnetic>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-volt w-full mt-5"
            >
              Start chat<span className="btn-arrow">→</span>
            </a>
          </Magnetic>
        </div>
      </Reveal>
      <Reveal delay={260}>
        <div className="card-dark p-6">
          <p className="eyebrow text-mist">Follow us</p>
          <div className="mt-5 flex items-center gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex items-center justify-center rounded-full border border-line text-mist transition-colors hover:bg-volt hover:border-volt hover:text-ink"
                style={{ width: 38, height: 38 }}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
          <p className="text-xs font-light text-mist mt-4">
            @scepto_import — TikTok · Facebook · X
          </p>
        </div>
      </Reveal>
    </div>
  );
}
