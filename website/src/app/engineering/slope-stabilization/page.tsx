import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Slope Stabilization | Terren",
  description:
    "Terren supports slope stabilization projects with terrain review, cut slope assessment, erosion risk review, slope drainage, retaining structures and engineering coordination.",
};

const capabilities = [
  "Cut slope assessment support",
  "Rockfall risk review",
  "Erosion-prone area review",
  "Slope drainage review",
  "Retaining wall support",
  "Gabion wall support",
  "Soil nail / anchor support coordination",
  "Shotcrete area review",
  "Roadside slope stabilization support",
];

const methods = [
  {
    title: "Terrain & Slope Review",
    text: "Slope geometry, visible instability, drainage conditions, erosion signs and site constraints are reviewed to understand practical risk points.",
  },
  {
    title: "Stabilization Option Support",
    text: "Suitable intervention directions may include retaining walls, gabions, anchors, soil nails, shotcrete, drainage improvement or surface protection.",
  },
  {
    title: "Access & Construction Coordination",
    text: "Support information can be prepared for roads, embankments, cut slopes and access corridors where slope performance affects project safety.",
  },
  {
    title: "Maintenance & Monitoring Inputs",
    text: "Where required, inspection points and maintenance considerations can be summarized for long-term slope performance and site management.",
  },
];

const deliverables = [
  "Slope condition review summaries",
  "Terrain risk awareness inputs",
  "Erosion and drainage observation notes",
  "Stabilization option support information",
  "Retaining structure and slope protection coordination inputs",
  "Roadside and embankment support notes",
  "Inspection and maintenance recommendation support",
  "Clear documentation for next-stage engineering decisions",
];

const applications = [
  "Road corridors",
  "Cut slopes",
  "Embankments",
  "Industrial terrain",
  "Infrastructure works",
  "Development access zones",
  "Rocky terrain",
  "Slope-sensitive sites",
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
              src="/images/service-slope-stabilization.jpg"
              alt="Slope Stabilization"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
          </div>

          <div className="container-shell relative flex min-h-[78vh] items-center py-24">
            <div className="max-w-4xl">
              <p className="gold-label">Engineering & Survey Services</p>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Slope Stabilization
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76">
                Terren supports slope-related project needs with practical
                terrain review, stabilization planning inputs and site-focused
                engineering coordination.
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
                Slope-sensitive support for safer terrain decisions.
              </h2>

              <p className="section-copy mt-6 text-white/70">
                Slope stabilization support helps project teams understand
                terrain condition, erosion risk, drainage behaviour and
                practical intervention considerations. Terren supports road,
                infrastructure, industrial and development projects where slope
                behaviour affects safety, access or long-term performance.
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
              From slope review to stabilization planning support.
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
              Technical scope under slope stabilization.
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
              Practical documentation for slope-sensitive works.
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