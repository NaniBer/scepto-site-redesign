import Magnetic from "../Magnetic";
import Reveal from "../Reveal";
import { SOCIALS } from "../../data/content";
import { GlobeIcon, MailIcon, PhoneIcon, PinIcon } from "./ContactIcons";

export function contactWebsite(contact) {
  if (contact.website) return contact.website;
  const domain = contact.email?.split("@")[1];
  return domain ? `www.${domain}` : "";
}

function InfoRow({ icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="contact-icon w-10 h-10 rounded-xl bg-volt/10 border border-volt/30 text-volt flex items-center justify-center shrink-0">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-mist/70">{label}</p>
        <div className="mt-1 text-sm text-ink leading-relaxed">{children}</div>
      </div>
    </li>
  );
}

const linkClass = "block py-1 hover:text-volt transition-colors";

export default function ContactDetails({ contact: CONTACT }) {
  const website = contactWebsite(CONTACT);
  return (
    <div className="lg:col-span-5 flex flex-col gap-5">
      <Reveal delay={80}>
        <div className="card-dark p-6 md:p-7">
          <p className="eyebrow text-mist">Contact information</p>
          <ul className="mt-6 space-y-5">
            <InfoRow icon={<PhoneIcon />} label="Phone">
              <a href={CONTACT.phoneHref} className={linkClass}>{CONTACT.phone}</a>
              {CONTACT.landline && <a href={CONTACT.landlineHref} className={linkClass}>{CONTACT.landline}</a>}
              {CONTACT.showroomPhone && <a href={CONTACT.showroomPhoneHref} className={linkClass}>{CONTACT.showroomPhone}</a>}
            </InfoRow>
            <InfoRow icon={<MailIcon />} label="Email">
              <a href={CONTACT.emailHref} className={linkClass}>{CONTACT.email}</a>
            </InfoRow>
            <InfoRow icon={<PinIcon />} label="Office address">
              <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {CONTACT.office}
              </a>
              {CONTACT.showroom && (
                <p className="text-xs font-light text-mist mt-2">Showroom: {CONTACT.showroom}</p>
              )}
            </InfoRow>
            {website && (
              <InfoRow icon={<GlobeIcon />} label="Website">
                <a href={`https://${website.replace(/^https?:\/\//, "")}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {website.replace(/^https?:\/\//, "")}
                </a>
              </InfoRow>
            )}
          </ul>
        </div>
      </Reveal>
      <Reveal delay={140}>
        <div className="card-dark p-6 md:p-7">
          <p className="eyebrow text-mist">Fast response</p>
          <h3 className="font-display font-semibold text-lg text-ink mt-3">Chat with us on WhatsApp</h3>
          <p className="text-sm font-light text-mist mt-2">
            Send your specs, photos or site details — a sales engineer replies directly.
          </p>
          <Magnetic>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-volt w-full mt-5">
              Start chat<span className="btn-arrow">→</span>
            </a>
          </Magnetic>
        </div>
      </Reveal>
      <Reveal delay={200}>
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
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
