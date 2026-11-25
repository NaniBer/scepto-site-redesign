import { useState } from "react";
import Magnetic from "../Magnetic";
import { TOPICS } from "./ContactReasons";
import Reveal from "../Reveal";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "", website: "" };
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full bg-surface border rounded-[10px] px-3.5 py-3 text-ink text-sm outline-none transition-colors focus:border-volt placeholder:text-mist/40";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-[0.1em] text-mist mb-2"
      >
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  );
}

export default function ContactForm({ contact: CONTACT, quoteFor, topic }) {
  const preset = TOPICS[topic];
  const [form, setForm] = useState(() =>
    preset
      ? { ...EMPTY, subject: preset.subject, message: preset.message }
      : quoteFor
      ? {
          ...EMPTY,
          subject: `Quote request: ${quoteFor}`,
          message: `Hello Scepto team, I would like a quote for ${quoteFor}. Please share pricing, availability and delivery details.`,
        }
      : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const validate = (values) => {
    const errs = {};
    if (!values.name.trim()) errs.name = "Full name is required";
    else if (values.name.trim().length > 100)
      errs.name = "Full name must be 100 characters or fewer";
    if (!values.email.trim()) errs.email = "Email address is required";
    else if (!EMAIL_RE.test(values.email.trim()))
      errs.email = "Please enter a valid email address";
    if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
      errs.phone = "Please enter a valid phone number";
    if (!values.subject.trim()) errs.subject = "Subject is required";
    else if (values.subject.trim().length > 200)
      errs.subject = "Subject must be 200 characters or fewer";
    if (!values.message.trim()) errs.message = "Message is required";
    else if (values.message.trim().length > 5000)
      errs.message = "Message must be 5000 characters or fewer";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!form.website) {
      const errs = validate(form);
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      setForm(EMPTY);
      window.setTimeout(() => setStatus("idle"), 5000);
    }, 1200);
  };

  const sending = status === "sending";

  return (
    <Reveal>
      <div className="card-dark p-6 md:p-10">
        <h2 className="font-display font-bold text-2xl text-ink">
          Request a quote
        </h2>
        <p className="text-sm font-light text-mist mt-2">
          Tell us about your project and we&apos;ll get back to you
          within one business day.
        </p>
        <form className="mt-8" noValidate onSubmit={handleSubmit}>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            value={form.website}
            onChange={handleChange}
          />
          <div className="grid sm:grid-cols-2 gap-5">
            <Field id="name" label="Full name" error={errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClass}
                style={{
                  borderColor: errors.name
                    ? "#f87171"
                    : "var(--color-line)",
                }}
              />
            </Field>
            <Field
              id="email"
              label="Email address"
              error={errors.email}
            >
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className={inputClass}
                style={{
                  borderColor: errors.email
                    ? "#f87171"
                    : "var(--color-line)",
                }}
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field id="phone" label="Phone number" error={errors.phone}>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+251 9XX XX XX XX"
                className={inputClass}
                style={{
                  borderColor: errors.phone
                    ? "#f87171"
                    : "var(--color-line)",
                }}
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field id="subject" label="Subject" error={errors.subject}>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What do you need?"
                className={inputClass}
                style={{
                  borderColor: errors.subject
                    ? "#f87171"
                    : "var(--color-line)",
                }}
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field id="message" label="Message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your site, load or project…"
                className={inputClass}
                style={{
                  borderColor: errors.message
                    ? "#f87171"
                    : "var(--color-line)",
                }}
              />
            </Field>
          </div>
          <Magnetic>
            <button
              type="submit"
              disabled={sending}
              className={`btn-volt w-full !py-3.5 mt-2${
                sending ? " opacity-70" : ""
              }`}
            >
              {sending ? (
                "Sending…"
              ) : status === "sent" ? (
                "Message sent"
              ) : (
                <>
                  Submit<span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </Magnetic>
          {status === "sent" && (
            <div
              className="mt-5 p-4 rounded-[10px] text-sm flex items-center gap-3 border"
              style={{
                backgroundColor: "rgba(34,197,94,0.08)",
                borderColor: "rgba(34,197,94,0.25)",
                color: "#4ade80",
              }}
            >
              <svg
                className="w-4 h-4 stroke-green-400 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span>
                Your message has been sent successfully. We&apos;ll be
                in touch shortly.
              </span>
            </div>
          )}
          {status === "error" && (
            <div
              className="mt-5 p-4 rounded-[10px] text-sm flex items-center gap-3 border"
              style={{
                backgroundColor: "rgba(239,68,68,0.08)",
                borderColor: "rgba(239,68,68,0.25)",
                color: "#f87171",
              }}
            >
              <svg
                className="w-4 h-4 stroke-red-400 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
              <span>Something went wrong. Please try again.</span>
            </div>
          )}
        </form>
        <p className="mt-6 text-center text-sm font-light text-mist">
          Prefer email?{" "}
          <a
            href={CONTACT.emailHref}
            className="text-volt font-medium"
          >
            {CONTACT.email}
          </a>
        </p>
      </div>
    </Reveal>
  );
}
