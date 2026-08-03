import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TopoHeroField from "@/components/TopoHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "Topographic Survey";
const pageDescription =
  "Terren supports topographic survey work including UAV survey, GNSS control, RTK and PPK workflows, contours, orthophotos, CAD, GIS and engineering-ready terrain deliverables.";
const pageUrl = "https://terrenintl.com/engineering/topographic-survey/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: {
      en: pageUrl,
      ar: "https://terrenintl.com/ar/engineering/topographic-survey/",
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

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Topographic Survey",
  "description": "UAV survey, GNSS control, RTK and PPK workflows, contours, orthophotos, CAD, GIS and engineering-ready terrain deliverables.",
  "url": "https://terrenintl.com/engineering/topographic-survey/",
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
              src="/images/service-topographic-survey.jpg"
              alt="Topography Survey"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
            <TopoHeroField />

            {/* Contour-mask reveal — plays once on load */}
            <div className="topo-reveal-band topo-reveal-band-1" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-2" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-3" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-4" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-5" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">01</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">Engineering & Survey Services</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                Topography Survey
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                Every design decision starts with knowing the ground you're building on. Terren's topographic survey work turns raw terrain into levels, contours and site data your engineers can actually design against.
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
          {/* Section transition continuity: hero contours fade in faintly at the top, then dissolve */}
          <div className="topo-continuity" aria-hidden="true">
            <svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid slice">
              <path d="M-50 60 C 120 30, 240 80, 380 50 S 620 40, 760 65 S 1000 55, 1080 48" stroke="rgba(215,168,79,0.16)" strokeWidth="1" fill="none" />
              <path d="M-50 110 C 130 85, 250 125, 390 100 S 630 90, 770 112 S 1000 102, 1080 96" stroke="rgba(215,168,79,0.12)" strokeWidth="1" fill="none" />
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
                Know the ground before you build on it.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                Before a foundation is poured or a road is aligned, someone has to answer basic questions: how does this land actually sit? Where are the access points, obstructions and elevation changes that will shape the build? Terren's survey teams capture that picture in the field and turn it into data that infrastructure, industrial and development projects can build from — accurate, current, and ready for the next stage of design. Our topographic survey work covers sites across Riyadh, Jeddah, Dammam and Jubail's industrial zones, along with remote and regional project locations throughout Saudi Arabia.
              </p>

              <div className="mt-8 gsap-heading-sub">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">Technology</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["GNSS", "RTK / PPK", "UAV", "PHOTOGRAMMETRY", "CAD", "GIS"].map((tag) => (
                    <span
                      key={tag}
                      className="tech-tag"
                    >
                      {tag}
                    </span>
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
              From site data capture to engineering-ready survey outputs.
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
              Technical scope under topographic survey.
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
              Structured outputs that support project decisions.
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