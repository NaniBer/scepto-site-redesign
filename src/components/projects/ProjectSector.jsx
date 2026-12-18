import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

// Showroom/product photos used until real project photos are added (set `img` on a project to override).
const IMAGE_POOLS = {
  solar: ["/images/frontpage/IMG_3948.jpg"],
  inverter: ["/images/frontpage/IMG_3936.jpg", "/images/products/lithium-battery.png", "/images/products/kstar-hh6ks-allinone.png"],
  ups: ["/images/frontpage/IMG_3943.jpg", "/images/frontpage/IMG_3928.jpg", "/images/frontpage/IMG_3930.jpg", "/images/products/kstar-6kva-tower.png"],
};

function projectKind(project) {
  const text = [project.title, ...(project.items || []).map((item) => item.name)].join(" ").toLowerCase();
  if (text.includes("solar panel") || text.includes("rooftop")) return "solar";
  if (text.includes("inverter")) return "inverter";
  return "ups";
}

function withImages(projects) {
  const used = {};
  return projects.map((project) => {
    if (project.img) return { ...project, image: project.img };
    const kind = projectKind(project);
    const pool = IMAGE_POOLS[kind];
    const n = used[kind] || 0;
    used[kind] = n + 1;
    return { ...project, image: pool[n % pool.length] };
  });
}

function isCutout(src) {
  return /\.png$/i.test(src) || src.includes("/products/");
}

export default function ProjectSector({ sector, index: si }) {
  const dark = si % 2 === 0;
  const projects = withImages(sector.projects);
  return (
    <section className={dark ? "bg-bg text-ink" : "bg-paper text-inklight"}>
      <div className="shell py-12 md:py-16">
        <SectionHead tone={dark ? "dark" : "light"} title={sector.name} sub={sector.desc} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {projects.map((p, pi) => (
            <Reveal key={p.id} delay={pi * 80} className="h-full">
              <article
                className={`group relative h-full flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                  dark ? "bg-surface border-line hover:border-volt/40" : "bg-card border-linelight"
                }`}
              >
                <div className={`aspect-[16/10] overflow-hidden ${isCutout(p.image) ? "bg-white" : "bg-linelight/40"}`}>
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${isCutout(p.image) ? "object-contain p-6" : "object-cover"}`}
                  />
                </div>
                <div className="p-5 md:p-6 flex-1">
                  <p className={`text-xs font-medium ${dark ? "text-volt" : "text-arc"}`}>{p.client}</p>
                  <h3 className={`font-display font-semibold text-lg leading-tight mt-1.5 ${dark ? "text-ink" : "text-inklight"}`}>
                    {p.title}
                  </h3>
                  <p className={`text-sm font-light mt-3 leading-relaxed line-clamp-2 ${dark ? "text-mist" : "text-mistlight"}`}>
                    {p.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
