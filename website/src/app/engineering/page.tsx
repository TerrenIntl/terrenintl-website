import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Terren Engineering | Construction, Survey & Material Supply",
  description:
    "Terren Engineering supports industrial and construction projects with engineering and survey services, civil works, electrical works, material supply, manpower solutions and project execution support.",
};

const serviceLinks = [
  { title: "Engineering & Survey Services", href: "#survey" },
  { title: "Civil Works", href: "#civil" },
  { title: "Electrical Works", href: "#electrical" },
  { title: "Material Supply", href: "#supply" },
  { title: "Manpower Solutions", href: "#manpower" },
  { title: "Industries Served", href: "#industries" },
];

const surveyItems = [
  {
    title: "Topographic Survey",
    text:
      "Ground levels, existing features and site conditions are measured so engineers can understand the land before design or construction.",
  },
  {
    title: "Meteorological & Climate Data Support",
    text:
      "Weather-related information such as wind, rainfall, temperature and site climate conditions supports better project planning.",
  },
  {
    title: "Hydrological & Flood Risk Studies",
    text:
      "Water movement and flood-sensitive areas are studied so drainage and protection planning can be handled early.",
  },
  {
    title: "Drone IR Thermography",
    text:
      "Drone-based thermal imaging helps identify heat patterns, hotspots and potential performance issues in systems or assets.",
  },
  {
    title: "Slope Stabilization",
    text:
      "Slopes and ground conditions are reviewed to support practical stabilization planning and safer construction around uneven terrain.",
  },
];

const industries = [
  "Oil & Gas",
  "Petrochemical",
  "Power Generation",
  "Infrastructure",
  "Water & Sewage",
  "Industrial Plants",
  "Renewable Energy",
  "Mining & Minerals",
];

const process = [
  "Inquiry & Requirement",
  "Planning & Engineering",
  "Mobilization",
  "Execution",
  "Inspection & Testing",
  "Completion & Handover",
];

export default function EngineeringPage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#050505] text-white">
        {/* HERO */}
        <section className="page-hero dark-section dark-page-hero animate-hero">
          <div className="absolute inset-y-0 right-0 hidden w-[50%] bg-[url('/images/hero-worker-plant.png')] bg-cover bg-center opacity-25 lg:block" />

          <div className="container-shell relative">
            <div className="max-w-5xl">
              <p className="text-sm font-black uppercase tracking-[0.45em] text-[#d7a84f]">
                Solutions
              </p>

              <h1 className="mt-5 text-[clamp(2.1rem,4.4vw,3.95rem)] font-black leading-[1.02] tracking-[-0.04em]">
                Engineering, Construction & Material Supply.
              </h1>

              <p className="section-copy mt-7 max-w-4xl muted-light">
                Industrial and construction support through engineering and
                survey capability, civil works, electrical works, material
                supply, manpower solutions and practical project execution.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {serviceLinks.map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="group dark-card soft-card p-7"
                >
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="text-2xl font-black tracking-[-0.04em]">
                      {card.title}
                    </h3>
                    <span className="card-arrow">→</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SURVEY */}
        <section id="survey" className="light-section scroll-reveal py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-4xl">
              <p className="text-sm font-black uppercase tracking-[0.20em] text-black/65">Engineering & Survey Services</p>
              <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.035em]">
                Technical data for planning, design and asset support.
              </h2>
              <p className="section-copy mt-7 text-black/70">
                These services help clients understand the site, ground,
                environment and technical conditions before or during project
                execution.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {surveyItems.map((item, index) => (
                <div key={item.title} className="light-card soft-card p-7">
                  <span className="number-chip mb-7">0{index + 1}</span>
                  <h3 className="text-2xl font-black tracking-[-0.04em] text-black">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-7 text-black/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CIVIL */}
        <section id="civil" className="bg-white scroll-reveal py-24 text-black">
          <div className="container-shell">
            <p className="text-sm font-black uppercase tracking-[0.20em] text-black/65">Civil Works</p>
            <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.020em]">
              Civil works inclusive of earthworks and infrastructure.
            </h2>
            <p className="section-copy mt-7 max-w-4xl text-black/70">
              Civil support includes concrete works, equipment foundations, pipe
              support foundations, excavation, backfilling, roads, paving,
              drainage, manholes and cable trenches.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Concrete & Foundations",
                  text: "Concrete works, equipment bases, pipe support foundations and grouting.",
                },
                {
                  title: "Earthworks",
                  text: "Excavation, backfilling, site preparation and ground support.",
                },
                {
                  title: "Infrastructure",
                  text: "Cable trenches, roads, paving, drainage and manholes.",
                },
              ].map((item) => (
                <div key={item.title} className="light-card soft-card p-7">
                  <span className="icon-chip mb-7">◆</span>
                  <h3 className="text-2xl font-black text-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-black/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ELECTRICAL */}
        <section id="electrical" className="dark-section scroll-reveal py-24 text-white">
          <div className="container-shell">
            <p className="text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]">Electrical Works</p>
            <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.020em]">
              Electrical execution support for plants and facilities.
            </h2>
            <p className="section-copy mt-7 max-w-4xl muted-light">
              Electrical works may include panel installation, junction boxes,
              lighting, earthing, cable laying, tray and ladder works,
              termination, glanding, conduit works, testing and maintenance.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Installation",
                  text: "Panels, junction boxes, lighting systems and earthing works.",
                },
                {
                  title: "Cable Works",
                  text: "Cable laying, pulling, trays, ladders, glanding and termination.",
                },
                {
                  title: "Testing & Maintenance",
                  text: "Testing support and electrical maintenance for ongoing operations.",
                },
              ].map((item) => (
                <div key={item.title} className="dark-card soft-card p-7">
                  <span className="icon-chip mb-7">⚡</span>
                  <h3 className="text-2xl font-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-white/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUPPLY */}
        <section id="supply" className="light-section scroll-reveal py-24 text-black">
          <div className="container-shell">
            <p className="text-sm font-black uppercase tracking-[0.20em] text-black/65">Material Supply</p>
            <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.020em]">
              Project materials and consumables.
            </h2>
            <p className="section-copy mt-7 max-w-4xl text-black/70">
              Support for sourcing and supply of piping, electrical items,
              instruments, safety materials, civil materials and site
              consumables.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Piping",
                  text: "Pipes, fittings, flanges, valves, gaskets and bolts.",
                },
                {
                  title: "Electrical",
                  text: "Cables, cable trays, junction boxes and earthing materials.",
                },
                {
                  title: "Instruments & Safety",
                  text: "Instruments, safety items, civil materials and site consumables.",
                },
              ].map((item) => (
                <div key={item.title} className="light-card soft-card p-7">
                  <span className="icon-chip mb-7">+</span>
                  <h3 className="text-2xl font-black text-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-black/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MANPOWER */}
        <section id="manpower" className="bg-black scroll-reveal py-24 text-white">
          <div className="container-shell">
            <p className="text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]">Manpower Solutions</p>
            <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.020em]">
              Skilled and reliable manpower for complex projects.
            </h2>
            <p className="section-copy mt-7 max-w-4xl muted-light">
              Support can include skilled workforce, semi-skilled workforce,
              technical staff, general labour, supervisors and safety personnel.
            </p>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                "Skilled Workforce",
                "Semi-Skilled Workforce",
                "Technical Staff",
                "General Labour",
                "Supervisors",
                "Safety Personnel",
              ].map((item, index) => (
                <div key={item} className="dark-card soft-card p-7">
                  <span className="number-chip mb-7">0{index + 1}</span>
                  <h3 className="text-xl font-black">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="light-section scroll-reveal py-24 text-black">
          <div className="container-shell">
            <p className="text-sm font-black uppercase tracking-[0.20em] text-black/65">Industries Served</p>
            <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.020em]">
              Built for demanding project environments.
            </h2>
            <p className="section-copy mt-7 max-w-4xl text-black/70">
              Support for sectors where reliability, material readiness,
              technical coordination and safe execution matter.
            </p>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((industry) => (
                <div key={industry} className="light-card soft-card p-7">
                  <div className="mb-7 h-2 w-16 rounded-full bg-[#d7a84f]" />
                  <h3 className="text-2xl font-black tracking-[-0.04em] text-black">
                    {industry}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="dark-section scroll-reveal py-24 text-white">
          <div className="container-shell">
            <p className="text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]">Project Execution Process</p>
            <h2 className="mt-5 text-[clamp(2.45rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.020em]">
              We plan. We deliver. We close properly.
            </h2>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {process.map((item, index) => (
                <div key={item} className="dark-card soft-card p-6">
                  <span className="number-chip">0{index + 1}</span>
                  <h3 className="mt-6 text-lg font-black leading-6">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}