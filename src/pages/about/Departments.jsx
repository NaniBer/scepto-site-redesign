import { useEffect } from "react";
import CtaBand from "../../components/CtaBand";
import PageHero from "../../components/PageHero";
import AboutLinks from "../../components/about/AboutLinks";
import DepartmentsSection from "../../components/about/DepartmentsSection";
import { useContent } from "../../data/ContentContext";
import { buildAboutMenu } from "../../data/aboutMenu.js";

export default function Departments() {
  const { departments, sectors, images } = useContent();

  useEffect(() => {
    document.title = "Departments — Scepto Import PLC";
  }, []);

  return (
    <>
      <PageHero
        crumbs={[{ label: "About", to: "/about" }, { label: "Departments" }]}
        title={
          <>
            The teams behind <span className="text-volt">every project.</span>
          </>
        }
      />
      <DepartmentsSection departments={departments} images={images} head={false} />
      <AboutLinks items={buildAboutMenu(sectors)} exclude="/about/departments" />
      <CtaBand />
    </>
  );
}
