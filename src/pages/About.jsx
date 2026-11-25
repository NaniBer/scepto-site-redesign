import { useEffect } from "react";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import AboutLinks from "../components/about/AboutLinks";
import MissionVision from "../components/about/MissionVision";
import ShowroomQuote from "../components/about/ShowroomQuote";
import WhoWeAre from "../components/about/WhoWeAre";
import { useContent } from "../data/ContentContext";
import { buildAboutMenu } from "../data/aboutMenu.js";
import { MISSION, VALUES, VISION, WHAT_WE_DO } from "../data/aboutContent.js";
import { SITE_IMAGE_DEFAULTS } from "../data/site-images.js";

export default function About() {
  const {
    contact: CONTACT,
    videoEmbed: VIDEO_EMBED,
    aboutParagraphs: ABOUT_PARAGRAPHS,
    aboutMotto: ABOUT_MOTTO,
    sectors: SECTORS,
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
        image={images?.aboutHero || SITE_IMAGE_DEFAULTS.aboutHero}
        title={
          <>
            Energy, water & electromechanical, <span className="text-volt">done right.</span>
          </>
        }
        lead={ABOUT_PARAGRAPHS[0]}
      />
      <MissionVision whatWeDo={WHAT_WE_DO} mission={MISSION} vision={VISION} values={VALUES} />
      <WhoWeAre videoEmbed={VIDEO_EMBED} motto={ABOUT_MOTTO} facts={FACTS} />
      <ShowroomQuote contact={CONTACT} images={images} />
      <AboutLinks items={buildAboutMenu(SECTORS)} />
      <CtaBand />
    </>
  );
}
