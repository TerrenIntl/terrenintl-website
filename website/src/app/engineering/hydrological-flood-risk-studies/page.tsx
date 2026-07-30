import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const pageTitle = "Hydrological & Flood Risk Studies";
const pageDescription =
  "Terren provides hydrological and flood risk studies for projects across Saudi Arabia, including Jeddah, Riyadh and Dammam \u2014 catchment review, runoff understanding, drainage planning and flood exposure reporting.";
const pageUrl =
  "https://terrenintl.com/engineering/hydrological-flood-risk-studies/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: {
      en: pageUrl,
      ar: "https://terrenintl.com/ar/engineering/hydrological-flood-risk-studies/",
    },
  },
  openGraph: {
    title: `${pageTitle} | Terren`,
    description: pageDescription,
    url: pageUrl,
    siteName: "Terren",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${pageTitle} | Terren`,
    description: pageDescription,
  },
};

const capabilities = [
  "Catchment delineation support",
  "Wadi flow path identification",
  "Rainfall intensity review inputs",
  "Peak flow and runoff understanding",
  "Flood exposure review for site planning",
  "Flood depth and extent mapping support",
  "Drainage path assessment",
  "Culvert and crossing review inputs",
  "Flood protection recommendation support",
];

const methods = [
  {
    title: "Catchment & Flow Review",
    text: "Upstream catchments, wadi paths, low points and drainage directions are reviewed to understand how water may move through or around a project site.",
  },
  {
    title: "Rainfall & Runoff Understanding",
    text: "Rainfall intensity, surface runoff behaviour and likely flow concentration points are interpreted to support drainage and flood risk awareness.",
  },
  {
    title: "Flood Exposure Assessment",
    text: "Project-sensitive areas are reviewed for potential flood exposure, ponding, crossing risk and drainage limitations.",
  },
  {
    title: "Planning Support Outputs",
    text: "Findings are organized into project-facing notes, maps and summaries that help consultants, contractors and developers make informed decisions.",
  },
];

const deliverables = [
  "Catchment and drainage path support summaries",
  "Wadi flow and surface runoff interpretation notes",
  "Flood exposure review for planning and design teams",
  "Drainage-sensitive area identification",
  "Culvert, crossing and stormwater review inputs",
  "GIS-ready flood or drainage layers when required",
  "Flood protection and mitigation recommendation support",
  "Clear reporting to support technical decisions",
];

const applications = [
  "Wadi-influenced terrain",
  "Industrial development",
  "Infrastructure corridors",
  "Road planning",
  "Plant sites",
  "Drainage-sensitive areas",
  "Flood-prone land",
  "Development plots",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Hydrological & Flood Risk Studies",
  "description": "Catchment review, runoff understanding, drainage planning, flood exposure review and site risk reporting.",
  "url": "https://terrenintl.com/engineering/hydrological-flood-risk-studies/",
  "provider": {
    "@type": "Organization",
    "name": "Terren",
    "url": "https://terrenintl.com"
  },
  "areaServed": "SA"
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <SiteHeader />

      <main className="bg-[#050505] text-white">
        {/* HERO */}
        <section className="relative isolate min-h-[78vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/service-hydrological-flood-risk.jpg"
              alt="Hydrological and Flood Risk Studies"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
          </div>

          <div className="container-shell relative flex min-h-[78vh] items-center py-24">
            <div className="max-w-4xl">
              <p className="gold-label">Engineering & Survey Services</p>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Hydrological & Flood Risk Studies
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76">
                Water finds the lowest point — the question is whether your site planning found it first. Terren maps how water actually moves across a site before it becomes a drainage problem after construction.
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

              <h2 className="mt-5 text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em]">
                Understanding where water moves before construction begins.
              </h2>

              <p className="section-copy mt-6 text-white/70">
                Wadi paths, runoff concentration, low-lying ground — in much of Saudi Arabia's terrain, ignoring these isn't an option. Flood risk is a defined planning concern in cities like Jeddah, where drainage capacity and wadi behaviour directly affect site safety — the same considerations Terren applies to projects across Riyadh, Dammam and other flood-sensitive regions. We review catchments and flow patterns to flag where flooding or drainage risk could affect a site, then turn that into practical input for road planning, industrial layouts and infrastructure corridors, before it becomes an expensive surprise mid-construction.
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

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em]">
              From catchment understanding to flood risk support.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {methods.map((item) => (
                <div key={item.title} className="dark-card soft-card p-7">
                  <h3 className="text-xl font-bold leading-[1.2]">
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

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em]">
              Technical scope under hydrology and flood risk review.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div key={item} className="dark-card soft-card p-6">
                  <h3 className="text-lg font-bold leading-[1.2]">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DELIVERABLES */}
        <section className="bg-[#0d0d0d] py-24">
          <div className="container-shell">
            <p className="gold-label">Deliverables</p>

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em]">
              Clear reporting for drainage and flood-sensitive decisions.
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