import { SOCIALS } from "../../data/content.js";

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.8 2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export default function ContactBar({ contact }) {
  const linkClass = "inline-flex items-center gap-2 py-2 text-xs font-medium text-mist hover:text-volt transition-colors";
  return (
    <div className="contact-bar border-b border-line/60">
      <div className="shell flex items-center justify-between h-9">
        <div className="flex items-center gap-4 md:gap-7">
          <a href={contact.phoneHref} className={linkClass}>
            <span className="text-volt"><PhoneIcon /></span>
            {contact.phone}
          </a>
          <a href={contact.emailHref} className={`${linkClass} hidden sm:inline-flex`}>
            <span className="text-volt"><MailIcon /></span>
            {contact.email}
          </a>
        </div>
        <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-volt">
            <path d={SOCIALS[3].path} />
          </svg>
          <span className="hidden sm:inline">WhatsApp us</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
