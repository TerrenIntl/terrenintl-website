import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Topographic Survey | Terren",
  description:
    "Terren supports topographic survey work including UAV survey, GNSS control, RTK and PPK workflows, contours, orthophotos, CAD, GIS and engineering-ready terrain deliverables.",
};

const capabilities = [
  "UAV survey and photogrammetry support",
  "GNSS control point coordination",
  "RTK / PPK survey workflows",
  "Ground control point establishment",
  "Contours, DTM and DSM preparation",
  "Orthomosaic and terrain visualization",
  "CAD and GIS-ready deliverables",
  "Road alignment and corridor survey support",
  "Site feature mapping and level information",
];

const methods = [
  {
    title: "Control & Site Setup",
    text: "Survey control is established to support reliable positioning, level reference and alignment with project coordinate requirements.",
  },
  {
    title: "Drone & Ground Data Capture",
    text: "UAV photogrammetry and ground-based survey methods can be coordinated depending on terrain, access, project scale and accuracy needs.",
  },
  {
    title: "Terrain Processing",
    text: "Captured data is processed into usable terrain information such as contours, orthophotos, digital terrain models and site feature outputs.",
  },
  {
    title: "Engineering Output Preparation",
    text: "Outputs are prepared in formats suitable for engineers, consultants, contractors and project teams working on design or construction.",
  },
];

const deliverables = [
  "Topographic survey drawings with level information",
  "Contour maps for planning and preliminary design",
  "Orthomosaic / orthophoto outputs for site review",
  "Digital Terrain Model and Digital Surface Model support",
  "CAD-ready files such as DWG / DXF when required",
  "GIS-ready outputs such as SHP / GeoTIFF when required",
  "Survey information for road, access and corridor planning",
  "Terrain data to support site preparation and quantity review",
];

const applications = [
  "Industrial sites",
  "Infrastructure corridors",
  "Road projects",
  "Development plots",
  "Remote terrain",
  "Plant expansion areas",
  "Energy projects",
  "Construction planning",
];

export default function Page() {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#050505] text-white">
        {/* HERO */}
        <section className="relative isolate min-h-[78vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/service-topographic-survey.jpg"
              alt="Topographic Survey"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
          </div>

          <div className="container-shell relative flex min-h-[78vh] items-center py-24">
            <div className="max-w-4xl">
              <p className="gold-label">Engineering & Survey Services</p>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Topographic Survey
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76">
                Terren supports planning, design and construction teams with
                topographic survey services that clarify terrain, levels, site
                features, access conditions and project constraints before
                execution begins.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/engineering/" className="cta-btn cta-gold">
                  Back to Engineering
                </Link>

                <Link href="/#contact" className="cta-btn cta-outline">
                  Request Support
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="dark-section py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="gold-label">Overview</p>

              <h2 className="mt-5 text-[clamp(1.45rem,2.25vw,2.15rem)] font-black leading-[1.12] tracking-[-0.025em]">
                Terrain understanding for engineering and construction
                decisions.
              </h2>

              <p className="section-copy mt-6 text-white/70">
                Topographic survey helps project teams understand land levels,
                terrain behaviour, existing features, access routes and site
                limitations. Terren supports infrastructure, industrial,
                construction and development projects with field-ready survey
                information that can be used for planning, design coordination
                and execution support.
              </p>
            </div>

            <div className="dark-card soft-card p-7">
              <p className="gold-label">Applications</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {applications.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/78"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL METHOD */}
        <section className="bg-[#0d0d0d] py-24">
          <div className="container-shell">
            <p className="gold-label">Technical Method</p>

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-black leading-[1.12] tracking-[-0.025em]">
              From site data capture to engineering-ready survey outputs.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {methods.map((item) => (
                <div key={item.title} className="dark-card soft-card p-7">
                  <h3 className="text-xl font-black leading-[1.2]">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE COVER */}
        <section className="dark-section py-24">
          <div className="container-shell">
            <p className="gold-label">What We Cover</p>

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-black leading-[1.12] tracking-[-0.025em]">
              Technical scope under topographic survey.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div key={item} className="dark-card soft-card p-6">
                  <h3 className="text-lg font-black leading-[1.2]">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DELIVERABLES */}
        <section className="bg-[#0d0d0d] py-24">
          <div className="container-shell">
            <p className="gold-label">Deliverables</p>

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-black leading-[1.12] tracking-[-0.025em]">
              Structured outputs that support project decisions.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {deliverables.map((item) => (
                <div
                  key={item}
                  className="rounded-[26px] border border-white/10 bg-white/[0.04] p-6"
                >
                  <p className="text-white/76">{item}</p>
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