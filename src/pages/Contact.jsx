import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import ContactDetails from "../components/contact/ContactDetails";
import ContactForm from "../components/contact/ContactForm";
import ShowroomMap from "../components/contact/ShowroomMap";
import { useContent } from "../data/ContentContext";

export default function Contact() {
  const { contact: CONTACT } = useContent();
  const [params] = useSearchParams();
  const quoteFor = (params.get("product") || "").trim().slice(0, 120);

  useEffect(() => {
    document.title = "Contact — Scepto Import PLC";
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s power your next <span className="text-volt">project.</span>
          </>
        }
        lead="Quotes on solar, pumps, generators, UPS and water treatment systems — reach us by form, phone or WhatsApp."
      />

      <section className="bg-bg text-ink py-12 md:py-16">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <ContactForm contact={CONTACT} quoteFor={quoteFor} />
            <ContactDetails contact={CONTACT} />
          </div>
        </div>
      </section>

      <ShowroomMap contact={CONTACT} />
    </>
  );
}
