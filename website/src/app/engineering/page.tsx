import Link from "next/link";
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
    number: "01",
    title: "Topographic Survey",
    href: "/engineering/topographic-survey/",
    image: "/images/service-topographic-survey.jpg",
    text: "Ground levels, terrain features and site conditions captured to support design, construction and planning decisions.",
  },
  {
    number: "02",
    title: "Meteorological & Climate Data Support",
    href: "/engineering/meteorological-climate-data-support/",
    image: "/images/service-meteorological-climate.jpg",
    text: "Weather and climate-related data support for site planning, environmental understanding and project review.",
  },
  {
    number: "03",
    title: "Hydrological & Flood Risk Studies",
    href: "/engineering/hydrological-flood-risk-studies/",
    image: "/images/service-hydrological-flood-risk.jpg",
    text: "Runoff, drainage and flood-sensitive area review to support better planning and risk awareness.",
  },
  {
    number: "04",
    title: "Drone IR Thermography",
    href: "/engineering/drone-ir-thermography/",
    image: "/images/service-drone-ir-thermography.jpg",
    text: "Drone-based infrared inspection support for thermal review, anomaly identification and asset intelligence.",
  },
  {
    number: "05",
    title: "Slope Stabilization",
    href: "/engineering/slope-stabilization/",
    image: "/images/service-slope-stabilization.jpg",
    text: "Terrain and slope condition review to support stabilization planning, access safety and construction readiness.",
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

                {/* ENGINEERING & SURVEY SERVICES */}
        <section id="survey" className="light-section py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-4xl">
              <p className="text-base font-black uppercase tracking-[0.2em] text-black/65">
                Engineering & Survey Services
              </p>

              <h2 className="mt-5 text-[clamp(1.55rem,2.6vw,2.35rem)] font-black leading-[1.12] tracking-[-0.026em] text-black">
                Technical support services with clear detail pages for each discipline.
              </h2>

              <p className="section-copy mt-7 text-black/68">
                Explore Terren’s engineering and survey services. Each service
                card opens into its own page with scope, applications and
                typical deliverables.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {surveyItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative isolate min-h-[390px] overflow-hidden rounded-[2.2rem] border border-black/10 bg-black shadow-xl"
                >
                  <div className="absolute inset-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/50 transition duration-500 group-hover:bg-black/42" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/38 to-black/10" />
                  </div>

                  <div className="relative flex min-h-[390px] flex-col justify-between p-7">
                    <div className="flex items-start justify-between gap-5">
                      <span className="number-chip">{item.number}</span>

                      <span className="rounded-full border border-[#d7a84f]/45 bg-black/50 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#d7a84f] backdrop-blur">
                        View
                      </span>
                    </div>

                    <div>
                      <h3 className="max-w-md text-[clamp(1.35rem,2vw,1.75rem)] font-black leading-[1.1] tracking-[-0.025em] text-white">
                        {item.title}
                      </h3>

                      <p className="mt-5 max-w-md text-sm leading-7 text-white/76">
                        {item.text}
                      </p>

                      <p className="mt-7 text-sm font-black uppercase tracking-[0.18em] text-[#d7a84f]">
                        Open details →
                      </p>
                    </div>
                  </div>
                </Link>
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