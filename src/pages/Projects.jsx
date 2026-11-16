import { useEffect } from "react";
import BrandsSection from "../components/BrandsSection";
import ClientsSection from "../components/ClientsSection";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import CapabilitiesGrid from "../components/projects/CapabilitiesGrid";
import ProjectSector from "../components/projects/ProjectSector";
import StatsRow from "../components/projects/StatsRow";
import { useContent } from "../data/ContentContext";

export default function Projects() {
  const { projects: PROJECTS, clients: CLIENTS, partners: PARTNERS, foundedYear = 2013 } = useContent();

  useEffect(() => {
    document.title = "Projects — Scepto Import PLC";
  }, []);

  if (!PROJECTS) return null;

  const { intro, capabilities, sectors } = PROJECTS;
  const totalProjects = sectors.reduce((acc, s) => acc + s.projects.length, 0);
  const stats = [
    { num: totalProjects, label: " Projects delivered" },
    { num: sectors.length, label: " Sectors served" },
    { num: foundedYear, label: " Since" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title={
          <>
            Turnkey power solutions, <span className="text-volt">end to end.</span>
          </>
        }
        lead={intro}
      />
      <CapabilitiesGrid capabilities={capabilities} />
      <StatsRow stats={stats} />
      {sectors.map((sector, si) => (
        <ProjectSector key={sector.id} sector={sector} index={si} />
      ))}
      {CLIENTS && <ClientsSection clients={CLIENTS} />}
      <BrandsSection partners={PARTNERS} />
      <CtaBand />
    </>
  );
}
