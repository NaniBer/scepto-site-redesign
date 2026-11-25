import { useEffect } from "react";
import CtaBand from "../../components/CtaBand";
import PageHero from "../../components/PageHero";
import ClientDirectory from "../../components/about/ClientDirectory";
import { useContent } from "../../data/ContentContext";

export default function Organizations() {
  const { clients } = useContent();

  useEffect(() => {
    document.title = "Organizations We Serve — Scepto Import PLC";
  }, []);

  return (
    <>
      <PageHero
        crumbs={[{ label: "About", to: "/about" }, { label: "Organizations We Serve" }]}
        eyebrow="Trusted across Ethiopia"
        title={
          <>
            Organizations we <span className="text-volt">serve.</span>
          </>
        }
      />
      <ClientDirectory groups={clients?.groups || []} />
      <CtaBand />
    </>
  );
}
