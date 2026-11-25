import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import ContactDetails from "../components/contact/ContactDetails";
import ContactForm from "../components/contact/ContactForm";
import ContactReasons from "../components/contact/ContactReasons";
import ShowroomMap from "../components/contact/ShowroomMap";
import { useContent } from "../data/ContentContext";

export default function Contact() {
  const { contact: CONTACT } = useContent();
  const [params] = useSearchParams();
  const quoteFor = (params.get("product") || "").trim().slice(0, 120);
  const [topic, setTopic] = useState(null);

  useEffect(() => {
    document.title = "Contact — Scepto Import PLC";
  }, []);

  const selectTopic = (key) => {
    setTopic(key);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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

      <ContactReasons onSelect={selectTopic} />

      <section className="bg-bg text-ink pb-12 md:pb-16">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div id="contact-form" className="lg:col-span-7 scroll-mt-40">
              <ContactForm key={`${quoteFor}-${topic}`} contact={CONTACT} quoteFor={quoteFor} topic={topic} />
            </div>
            <ContactDetails contact={CONTACT} />
          </div>
        </div>
      </section>

      <ShowroomMap contact={CONTACT} />
    </>
  );
}
