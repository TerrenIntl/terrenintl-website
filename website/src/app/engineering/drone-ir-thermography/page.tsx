import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Drone IR Thermography | Terren",
  description:
    "Terren provides drone-based infrared thermography support for inspection, RGB review, thermal anomaly identification, GPS-tagged findings and field intelligence.",
};

const capabilities = [
  "RGB visual inspection support",
  "Drone-based infrared survey support",
  "Thermal anomaly identification",
  "Hotspot detection support",
  "GPS-tagged finding coordination",
  "Annotated inspection imagery",
  "Asset condition review support",
  "Tank, pipeline and plant structure inspection support",
  "Prioritized action reporting inputs",
];

const methods = [
  {
    title: "Aerial Visual Review",
    text: "Drone-based RGB imagery supports safe review of difficult-access areas, plant structures, roofs, tanks, pipelines and project assets.",
  },
  {
    title: "Thermal Data Capture",
    text: "Infrared imagery supports identification of heat patterns, hotspots, abnormal thermal signatures and inspection priorities.",
  },
  {
    title: "Finding Registration",
    text: "Visible and thermal observations can be organized with location references, image notes and severity grouping for project teams.",
  },
  {
    title: "Inspection Reporting",
    text: "Inspection findings are prepared into practical reporting outputs that support maintenance, asset review and project decision-making.",
  },
];

const deliverables = [
  "RGB and thermal inspection image sets",
  "Thermal anomaly and hotspot observation notes",
  "Annotated imagery for technical review",
  "GPS-tagged finding coordination where applicable",
  "Defect register or inspection observation list",
  "Severity grouping and action-priority support",
  "Asset condition review summaries",
  "Structured inspection report for project teams",
];

const applications = [
  "Industrial facilities",
  "Oil & gas assets",
  "Electrical systems",
  "Solar-related inspection support",
  "Remote assets",
  "Difficult-access structures",
  "Tanks and pipelines",
  "Plant equipment areas",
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
              src="/images/service-drone-ir-thermography.jpg"
              alt="Drone IR Thermography"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
          </div>

          <div className="container-shell relative flex min-h-[78vh] items-center py-24">
            <div className="max-w-4xl">
              <p className="gold-label">Engineering & Survey Services</p>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Drone IR Thermography
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76">
                Terren provides drone-based infrared thermography support to
                help project teams identify thermal patterns, hotspots,
                anomalies and inspection priorities safely and efficiently.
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
                Aerial visual and thermal insight for assets and facilities.
              </h2>

              <p className="section-copy mt-6 text-white/70">
                Drone IR thermography combines aerial access with thermal
                insight. It can support inspection of assets, facilities and
                areas where access is difficult, where safety is a concern or
                where thermal review can improve understanding of equipment or
                site conditions.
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
              From aerial capture to actionable inspection findings.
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
              Technical scope under drone IR thermography.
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
              Structured inspection outputs for asset understanding.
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