import SectionHead from "../SectionHead";
import { SITE_IMAGE_DEFAULTS } from "../../data/site-images.js";

export default function DepartmentsSection({ departments, images, head = true }) {
  return (
    <section className="bg-bg text-ink py-12 md:py-16 relative overflow-hidden">
      <div className="shell">
        {head && <SectionHead title="Departments" />}
        <div className={`${head ? "mt-10" : ""} lg:hidden`}>
          <img
            src={images?.logo || SITE_IMAGE_DEFAULTS.logoOnDark}
            alt="Scepto Import PLC"
            className="w-40 h-auto mx-auto mb-8"
          />
          <ol className="grid sm:grid-cols-2 sm:gap-x-8">
            {departments.map((dept) => (
              <li key={dept.num} className="flex items-start gap-4 border-t border-line py-5">
                <span className="w-8 shrink-0 font-display text-lg font-semibold leading-snug tabular-nums text-volt">
                  {dept.num}
                </span>
                <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-ink">
                  {dept.name}
                </h3>
              </li>
            ))}
          </ol>
        </div>
        <div className={`${head ? "mt-12" : ""} hidden lg:flex items-center justify-center`}>
            <div className="relative w-full max-w-[680px] aspect-square">
              <div
                className="absolute inset-[8%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--color-volt) 12%, transparent) 0%, color-mix(in srgb, var(--color-arc) 25%, transparent) 40%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div
                className="ring-spin absolute inset-[18%] rounded-full border border-dashed border-volt/30"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[4%] rounded-full border border-line/40"
                aria-hidden="true"
              />
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                {departments.map((dept, i) => {
                  const angle =
                    (i / departments.length) * 2 * Math.PI - Math.PI / 2;
                  const x = 50 + Math.cos(angle) * 42;
                  const y = 50 + Math.sin(angle) * 42;
                  return (
                    <line
                      key={dept.num}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      style={{ stroke: i % 2 === 0 ? "color-mix(in srgb, var(--color-volt) 40%, transparent)" : "color-mix(in srgb, var(--color-arc) 70%, transparent)" }}
                      strokeWidth="0.5"
                      strokeDasharray="1.5 1.5"
                    />
                  );
                })}
              </svg>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center">
                <div
                  className="logo-glow w-44 h-44 md:w-56 md:h-56 rounded-full flex items-center justify-center shadow-2xl p-6 md:p-8"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-volt) 0%, var(--color-voltup) 50%, var(--color-volt) 100%)",
                    boxShadow: "0 0 40px color-mix(in srgb, var(--color-volt) 30%, transparent)",
                  }}
                >
                  <img
                    src={images?.logo || SITE_IMAGE_DEFAULTS.logo}
                    alt="Scepto Import PLC"
                    className="w-full h-auto brightness-0 invert"
                  />
                </div>
              </div>
              {departments.map((dept, i) => {
                const angle =
                  (i / departments.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 42;
                const x = 50 + Math.cos(angle) * radius;
                const y = 50 + Math.sin(angle) * radius;
                const accent = i % 2 === 0 ? "volt" : "arc";
                return (
                  <div
                    key={dept.num}
                    className="absolute -translate-x-1/2 -translate-y-1/2 text-center z-10"
                    style={{ left: `${x}%`, top: `${y}%`, width: "30%" }}
                  >
                    <div
                      className="rounded-xl p-3 md:p-4 hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden backdrop-blur"
                      style={{
                        background:
                          accent === "volt"
                            ? "linear-gradient(135deg, color-mix(in srgb, var(--color-volt) 12%, transparent), color-mix(in srgb, var(--color-volt) 4%, transparent))"
                            : "linear-gradient(135deg, color-mix(in srgb, var(--color-arc) 40%, transparent), color-mix(in srgb, var(--color-arc) 15%, transparent))",
                        border: `1px solid ${accent === "volt" ? "color-mix(in srgb, var(--color-volt) 35%, transparent)" : "color-mix(in srgb, var(--color-arc) 70%, transparent)"}`,
                        boxShadow: `0 4px 20px ${accent === "volt" ? "color-mix(in srgb, var(--color-volt) 8%, transparent)" : "color-mix(in srgb, var(--color-arc) 25%, transparent)"}`,
                      }}
                    >
                      <span
                        className="font-display font-bold text-lg md:text-xl block leading-none mb-1"
                        style={{ color: accent === "volt" ? "var(--color-volt)" : "var(--color-ink)" }}
                      >
                        {dept.num}
                      </span>
                      <h3 className="font-display font-semibold text-[11px] md:text-sm text-ink mt-1 leading-tight">
                        {dept.name}
                      </h3>
                      <span
                        className="absolute bottom-0 left-0 right-0 h-1"
                        style={{
                          background:
                            accent === "volt"
                              ? "linear-gradient(90deg, var(--color-volt), transparent)"
                              : "linear-gradient(90deg, var(--color-arc), transparent)",
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
      </div>
    </section>
  );
}
