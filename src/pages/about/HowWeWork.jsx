import { useEffect } from "react";
import CtaBand from "../../components/CtaBand";
import PageHero from "../../components/PageHero";
import AboutLinks from "../../components/about/AboutLinks";
import ProcessSection from "../../components/about/ProcessSection";
import { useContent } from "../../data/ContentContext";
import { buildAboutMenu } from "../../data/aboutMenu.js";
import { SITE_IMAGE_DEFAULTS } from "../../data/site-images.js";

export default function HowWeWork() {
  const { process, sectors, images } = useContent();

  useEffect(() => {
    document.title = "How We Work — Scepto Import PLC";
  }, []);

  return (
    <>
      <PageHero
        crumbs={[{ label: "About", to: "/about" }, { label: "How We Work" }]}
        image={images?.homeShowroom || SITE_IMAGE_DEFAULTS.homeShowroom}
        title={
          <>
            How we <span className="text-volt">work.</span>
          </>
        }
        lead="Four steps from the first site visit to long-term support."
      />
      <ProcessSection steps={process} head={false} />
      <AboutLinks items={buildAboutMenu(sectors)} exclude="/about/how-we-work" />
      <CtaBand />
    </>
  );
}
