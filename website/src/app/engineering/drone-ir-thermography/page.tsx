import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ThermalHeroField from "@/components/ThermalHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "Drone IR Thermography";
const pageDescription =
  "Terren provides drone-based infrared thermography for industrial and solar farm inspection across Saudi Arabia, including Jubail, Yanbu, Riyadh, Dammam and Jeddah \u2014 thermal anomaly identification, RGB review and GPS-tagged findings.";
const pageUrl = "https://terrenintl.com/engineering/drone-ir-thermography/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: {
      en: pageUrl,
      ar: "https://terrenintl.com/ar/engineering/drone-ir-thermography/",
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
  "Solar panel & solar farm inspection",
  "Remote assets",
  "Difficult-access structures",
  "Tanks and pipelines",
  "Plant equipment areas",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Drone IR Thermography",
  "description": "Drone-based infrared thermography for industrial and solar farm inspection, RGB review, thermal anomaly identification, GPS-tagged findings and field intelligence.",
  "url": "https://terrenintl.com/engineering/drone-ir-thermography/",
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
              src="/images/service-drone-ir-thermography.jpg"
              alt="Drone IR Thermography"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
            <ThermalHeroField />
            <div className="thermal-reveal-cover" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">04</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">Engineering & Survey Services</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{animationDelay:"80ms"}}>
                Drone IR Thermography
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{animationDelay:"160ms"}}>
                Some faults don't show up until you look with the right eyes. Terren's drone-mounted infrared inspections catch heat anomalies on tanks, pipelines and plant structures that a ground walkthrough simply can't see.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row topo-fade-up" style={{animationDelay:"240ms"}}>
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
          <div className="thermal-continuity" aria-hidden="true">
            <svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid slice">
              <line x1="0" y1="60" x2="1000" y2="60" stroke="rgba(215,168,79,0.1)" strokeWidth="1" />
              <line x1="0" y1="120" x2="1000" y2="120" stroke="rgba(215,168,79,0.07)" strokeWidth="1" />
              <line x1="250" y1="0" x2="250" y2="200" stroke="rgba(215,168,79,0.08)" strokeWidth="1" />
              <line x1="750" y1="0" x2="750" y2="200" stroke="rgba(215,168,79,0.08)" strokeWidth="1" />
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
                Thermal insight that ground inspection alone can't provide.
              </h2>

              <p className="section-copy mt-6 text-white/70">
                Sending someone up a tank or across a rooftop to inspect for defects is slow and, more often than it should be, risky. Terren's drones combine standard visual footage with infrared imaging to flag hotspots, thermal irregularities and early-stage faults across hard-to-reach industrial assets — turning a manual, high-risk inspection into a faster, safer, better-documented one. This includes solar farm and solar panel inspection, where thermal imaging quickly identifies underperforming cells and hot spots that cut into energy output. Our thermography teams regularly work across Jubail and Yanbu's petrochemical and industrial complexes, along with plant, facility and solar site inspections in Riyadh, Dammam and Jeddah.
              </p>

              <div className="mt-8 gsap-heading-sub">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">Technology</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["IR", "RGB", "GPS-TAGGED", "DRONE PLATFORM"].map((tag) => (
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
              From aerial capture to actionable inspection findings.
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
              Technical scope under drone IR thermography.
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
              Structured inspection outputs for asset understanding.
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