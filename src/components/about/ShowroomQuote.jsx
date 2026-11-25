import Reveal from "../Reveal";
import { SITE_IMAGE_DEFAULTS } from "../../data/site-images.js";

export default function ShowroomQuote({ contact, images }) {
  return (
    <section className="bg-bg py-12 md:py-16">
      <div className="shell grid lg:grid-cols-2 gap-6 items-stretch">
        <Reveal className="h-full">
          <div className="relative rounded-2xl overflow-hidden border border-line h-full min-h-[380px]">
            <img
              src={images?.aboutShowroom || SITE_IMAGE_DEFAULTS.aboutShowroom}
              alt="Scepto Import PLC showroom storefront at Gorgoreos Roundabout, Addis Ababa"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/80 to-bg/40"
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
                  href={contact.phoneHref}
                  className="block text-sm font-medium text-volt py-1.5"
                >
                  Head office — {contact.phone}
                </a>
                <a
                  href={contact.showroomPhoneHref}
                  className="block text-sm font-medium text-volt py-1.5"
                >
                  Showroom — {contact.showroomPhone}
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
  );
}
