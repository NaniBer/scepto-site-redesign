import { useEffect } from "react";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import DepartmentsSection from "../components/about/DepartmentsSection";
import ProcessSection from "../components/about/ProcessSection";
import SectorsSection from "../components/about/SectorsSection";
import ShowroomQuote from "../components/about/ShowroomQuote";
import WhoWeAre from "../components/about/WhoWeAre";
import { useContent } from "../data/ContentContext";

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
    images,
    products: PRODUCTS,
  } = useContent();

  useEffect(() => {
    document.title = "About — Scepto Import PLC";
  }, []);

  const FACTS = [
    { num: PRODUCTS.length, label: " product lines" },
    { num: (PARTNERS || []).length, label: " principal partners" },
    { num: (DEPARTMENTS || []).length, label: " departments" },
  ];

  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Energy, water & electromechanical, <span className="text-volt">done right.</span>
          </>
        }
        lead={ABOUT_PARAGRAPHS[0]}
      />
      <WhoWeAre videoEmbed={VIDEO_EMBED} motto={ABOUT_MOTTO} facts={FACTS} />
      <SectorsSection sectors={SECTORS} />
      <ProcessSection steps={PROCESS} />
      <ShowroomQuote contact={CONTACT} images={images} />
      <DepartmentsSection departments={DEPARTMENTS} images={images} />
      <CtaBand />
    </>
  );
}
