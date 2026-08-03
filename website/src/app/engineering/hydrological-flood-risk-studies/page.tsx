import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HydroHeroField from "@/components/HydroHeroField";
import ScrollReveals from "@/components/ScrollReveals";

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
        <ScrollReveals />
        {/* HERO */}
        <section className="relative isolate min-h-[82vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/service-hydrological-flood-risk.jpg"
              alt="Hydrological and Flood Risk Studies"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
            <HydroHeroField />
            <div className="hydro-reveal-streak hydro-reveal-streak-1" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-2" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-3" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-4" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-5" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">03</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">Engineering & Survey Services</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                Hydrological & Flood Risk Studies
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                Water finds the lowest point — the question is whether your site planning found it first. Terren maps how water actually moves across a site before it becomes a drainage problem after construction.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row topo-fade-up" style={{ animationDelay: "240ms" }}>
                <Link href="/engineering/#survey" className="cta-btn cta-gold">
                  Back to Engineering
                </Link>

                <Link href="/#contact" className="cta-btn cta-outline">
                  Request Support
                </Link>
              </div>
            </div>

            <div className="topo-scroll-indicator" aria-hidden="true">
              <span className="topo-scroll-line" />
              <span className="text-xs font-black uppercase tracking-[0.24em] text-white/50">Explore</span>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="dark-section py-24 relative overflow-hidden">
          <div className="hydro-continuity" aria-hidden="true">
            <svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid slice">
              <path d="M150 -20 C 170 40, 130 90, 170 150 S 210 200, 190 240" stroke="rgba(215,168,79,0.14)" strokeWidth="1" fill="none" />
              <path d="M420 -20 C 440 50, 400 100, 440 160 S 470 210, 450 250" stroke="rgba(215,168,79,0.1)" strokeWidth="1" fill="none" />
              <path d="M700 -20 C 720 45, 680 95, 720 155 S 750 205, 730 245" stroke="rgba(215,168,79,0.12)" strokeWidth="1" fill="none" />
            </svg>
          </div>

          <div className="container-shell relative grid gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div className="gsap-heading-group">
              <div className="technical-editorial-header">
                <span className="technical-editorial-num">01</span>
                <p className="gold-label !mt-0 gsap-heading-eyebrow">Overview</p>
              </div>
              <div className="technical-editorial-rule" />

              <h2 className="mt-5 text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
                Understanding where water moves before construction begins.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                Wadi paths, runoff concentration, low-lying ground — in much of Saudi Arabia's terrain, ignoring these isn't an option. Flood risk is a defined planning concern in cities like Jeddah, where drainage capacity and wadi behaviour directly affect site safety — the same considerations Terren applies to projects across Riyadh, Dammam and other flood-sensitive regions. We review catchments and flow patterns to flag where flooding or drainage risk could affect a site, then turn that into practical input for road planning, industrial layouts and infrastructure corridors, before it becomes an expensive surprise mid-construction.
              </p>

              <div className="mt-8 gsap-heading-sub">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">Technology</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["CATCHMENT MAPPING", "GIS", "FLOW MODELING", "DRAINAGE REVIEW"].map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="dark-card soft-card p-7 gsap-reveal-left">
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
          <div className="container-shell gsap-heading-group">
            <div className="technical-editorial-header">
              <span className="technical-editorial-num">02</span>
              <p className="gold-label !mt-0 gsap-heading-eyebrow">Technical Method</p>
            </div>
            <div className="technical-editorial-rule" />

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
              From catchment understanding to flood risk support.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 gsap-reveal-stagger">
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
          <div className="container-shell gsap-heading-group">
            <div className="technical-editorial-header">
              <span className="technical-editorial-num">03</span>
              <p className="gold-label !mt-0 gsap-heading-eyebrow">What We Cover</p>
            </div>
            <div className="technical-editorial-rule" />

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
              Technical scope under hydrology and flood risk review.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 gsap-reveal-stagger">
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
          <div className="container-shell gsap-heading-group">
            <div className="technical-editorial-header">
              <span className="technical-editorial-num">04</span>
              <p className="gold-label !mt-0 gsap-heading-eyebrow">Deliverables</p>
            </div>
            <div className="technical-editorial-rule" />

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
              Clear reporting for drainage and flood-sensitive decisions.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 gsap-reveal-stagger">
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