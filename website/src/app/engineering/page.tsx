import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const pageTitle = "Terren Engineering | Construction, Survey & Material Supply";
const pageDescription =
  "Terren Engineering supports industrial and construction projects with engineering and survey services, civil works, electrical works, material supply, manpower solutions and project execution support.";
const pageUrl = "https://terrenintl.com/engineering/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: {
      en: pageUrl,
      ar: "https://terrenintl.com/ar/engineering/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "Terren",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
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
    title: "Topography Survey",
    href: "/engineering/topographic-survey/",
    image: "/images/service-topographic-survey.jpg",
    text: "The elevation data, terrain features and site conditions your design team needs before drawings can even start.",
  },
  {
    number: "02",
    title: "Meteorological & Climate Data Support",
    href: "/engineering/meteorological-climate-data-support/",
    image: "/images/service-meteorological-climate.jpg",
    text: "Wind, rainfall and temperature data that turns climate from an assumption into a documented planning input.",
  },
  {
    number: "03",
    title: "Hydrological & Flood Risk Studies",
    href: "/engineering/hydrological-flood-risk-studies/",
    image: "/images/service-hydrological-flood-risk.jpg",
    text: "Where water moves on your site, mapped before it becomes a drainage problem after construction.",
  },
  {
    number: "04",
    title: "Drone IR Thermography",
    href: "/engineering/drone-ir-thermography/",
    image: "/images/service-drone-ir-thermography.jpg",
    text: "Heat signatures and hidden faults on tanks, pipelines and rooftops, spotted safely from the air.",
  },
  {
    number: "05",
    title: "Slope Stabilization",
    href: "/engineering/slope-stabilization/",
    image: "/images/service-slope-stabilization.jpg",
    text: "Instability signs on cut slopes and embankments, caught before they threaten access or safety.",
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

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Engineering, Construction & Material Supply",
  "description": "Engineering and survey services, civil works, electrical works, material supply, manpower solutions and project execution support for industrial and construction projects.",
  "url": "https://terrenintl.com/engineering/",
  "provider": {
    "@type": "Organization",
    "name": "Terren",
    "url": "https://terrenintl.com"
  },
  "areaServed": "SA"
};

export default function EngineeringPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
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
                When a project needs reliable ground data, skilled hands on site, or materials that arrive on schedule, Terren fills the gap between planning and execution — through survey and engineering, civil and electrical works, and material and manpower supply. Our teams work on sites across Riyadh, Jeddah, Dammam, Khobar and Jubail's industrial zones, and throughout the wider Eastern Province.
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

              <h2 className="mt-5 text-[clamp(1.55rem,2.6vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.026em] text-black">
                Precise field data and technical insight, before a single decision gets made.
              </h2>

              <p className="section-copy mt-7 text-black/68">
                From terrain and topography to climate, hydrology and slope
                risk, Terren’s survey and engineering services give project
                teams the technical clarity they need before design,
                construction or execution begins.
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
                      <span className="block h-[3px] w-8 rounded-full bg-[#d7a84f]" />

                      <span className="rounded-full border border-[#d7a84f]/45 bg-black/50 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#d7a84f] backdrop-blur">
                        View
                      </span>
                    </div>

                    <div>
                      <h3 className="max-w-md text-[clamp(1.35rem,2vw,1.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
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
              Civil works including earthworks and infrastructure.
            </h2>
            <p className="section-copy mt-7 max-w-4xl text-black/70">
              Concrete, foundations, roads and drainage — the physical groundwork every industrial and construction site depends on before anything else goes up.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Concrete & Foundations",
                  text: "Poured and grouted to hold equipment loads and pipe runs exactly where they need to be.",
                },
                {
                  title: "Earthworks",
                  text: "Cut, filled and prepared so the ground itself is ready for what gets built on it.",
                },
                {
                  title: "Infrastructure",
                  text: "The trenches, roads and drainage networks a site depends on once construction moves in.",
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
              Electrical work that keeps plants and facilities running.
            </h2>
            <p className="section-copy mt-7 max-w-4xl muted-light">
              From panel installation to cable pulling and termination, Terren's electrical teams handle the work that powers a facility — and the testing that proves it's done right.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Installation",
                  text: "Panels, junction boxes and lighting systems installed and earthed to spec.",
                },
                {
                  title: "Cable Works",
                  text: "Cable routes laid, pulled and terminated cleanly, tray to tray.",
                },
                {
                  title: "Testing & Maintenance",
                  text: "Ongoing testing and maintenance that keeps a live facility from going dark.",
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
              Materials that show up when the schedule needs them.
            </h2>
            <p className="section-copy mt-7 max-w-4xl text-black/70">
              Terren sources and supplies the piping, electrical items, instruments and site consumables that keep a project moving, so procurement delays don't become construction delays.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Piping",
                  text: "Pipes, fittings, flanges and valves, sourced and supplied to spec.",
                },
                {
                  title: "Electrical",
                  text: "Cables, trays and junction boxes ready for installation on schedule.",
                },
                {
                  title: "Instruments & Safety",
                  text: "Instrumentation, safety equipment and the site consumables crews go through daily.",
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
              The workforce mix a complex project actually needs.
            </h2>
            <p className="section-copy mt-7 max-w-4xl muted-light">
              From skilled tradespeople to safety personnel and supervisors, Terren mobilizes crews matched to the job, not a one-size-fits-all headcount.
            </p>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                "Skilled Workforce",
                "Semi-Skilled Workforce",
                "Technical Staff",
                "General Labour",
                "Supervisors",
                "Safety Personnel",
              ].map((item) => (
                <div key={item} className="dark-card soft-card p-7">
                  <span className="block h-[3px] w-7 rounded-full bg-[#d7a84f] mb-7" />
                  <h3 className="text-xl font-bold">{item}</h3>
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
              Oil and gas, power generation, water infrastructure: sectors where a missed deadline or a safety lapse is never a minor issue. Terren works to that standard.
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
              We plan. We deliver. We close out every project properly.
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