import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const divisions = [
  {
    number: "01",
    title: "Interiors",
    subtitle: "Interior Design & Fit-Out",
    text:
      "Refined residential and commercial spaces planned with intention, visualized in detail and delivered with disciplined execution.",
    href: "/interiors",
  },
  {
    number: "02",
    title: "Engineering",
    subtitle: "Engineering, Construction & Material Supply",
    text:
      "Technical project support for industrial, oil & gas, civil, electrical, manpower and material supply requirements.",
    href: "/engineering",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#050505] text-white">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 hero-grid opacity-35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.20),transparent_30%),linear-gradient(135deg,#050505_0%,#101010_52%,#050505_100%)]" />

          <div className="container-shell relative hero-shell animate-hero">
            <div>
              <p className="gold-label">Design • Build • Supply</p>

              <div className="mt-8">
                <div className="logo-chip hero-logo-chip sweep">
                  <span className="logo-crop logo-crop-hero">
                    <img src="/images/terren-logo.png" alt="Terren logo" />
                  </span>
                </div>
              </div>

              <h1 className="hero-title mt-10 max-w-5xl">
                Refined interiors and reliable project support under one focused
                brand.
              </h1>

              <p className="section-copy mt-8 max-w-3xl muted-light">
                A two-division platform for premium interior design, fit-out,
                engineering, construction, material supply and industrial
                support.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/interiors" className="cta-btn cta-gold">
                  Explore Interiors
                </Link>
                <Link href="/engineering" className="cta-btn cta-outline">
                  Explore Engineering
                </Link>
              </div>
            </div>

            <div className="hero-media float-soft">
              <div className="hero-media-badge">
                <p className="gold-label">Capability</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    "Interior Design",
                    "Fit-Out Works",
                    "Engineering",
                    "Material Supply",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-white/75"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DIVISIONS */}
        <section className="dark-section scroll-reveal py-24">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.45em] text-[#d7a84f]">
              Divisions
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.65rem)] font-black leading-[1.04] tracking-[-0.045em]">Choose your service path.</h2>
              <p className="section-copy mt-6 muted-light">
                The homepage stays clean. Each division opens into its own
                dedicated page with detailed services and project logic.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {divisions.map((division) => (
                <Link
                  key={division.title}
                  href={division.href}
                  className="group dark-card soft-card division-card p-8 sm:p-10"
                >
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-8 flex items-start justify-between gap-6">
                        <span className="number-chip">{division.number}</span>
                        <span className="card-arrow">→</span>
                      </div>

                      <p className="gold-label">{division.subtitle}</p>

                      <h3 className="mt-5 text-3xl font-black tracking-[-0.035em] sm:text-4xl">
                        {division.title}
                      </h3>

                      <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
                        {division.text}
                      </p>
                    </div>

                    <div className="mt-10 text-sm font-black uppercase tracking-[0.24em] text-[#d7a84f]">
                      Open Section
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="light-section scroll-reveal py-24 text-black">
          <div className="container-shell grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.45em] text-black/65">
              About
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.65rem)] font-black leading-[1.04] tracking-[-0.045em] text-black">
                One brand. Two specialist capabilities.
              </h2>
              <p className="section-copy mt-7 max-w-3xl text-black/70">
                The brand combines refined design thinking with practical
                technical execution. It supports premium interior environments
                as well as engineering, construction and industrial project
                requirements.
              </p>
              <div className="gold-line mt-9" />
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  title: "Design",
                  text:
                    "Concepts, layouts, visualizations, finishes and detailed interior direction.",
                },
                {
                  title: "Build",
                  text:
                    "Fit-out works, civil works, electrical works and project execution support.",
                },
                {
                  title: "Supply",
                  text:
                    "Industrial materials, manpower solutions and project resource readiness.",
                },
              ].map((item) => (
                <div key={item.title} className="light-card soft-card p-7">
                  <span className="icon-chip mb-7">+</span>
                  <h3 className="text-3xl font-black tracking-[-0.04em] text-black">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-7 text-black/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="gold-section scroll-reveal py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.45em] text-black/65">Contact</p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.65rem)] font-black leading-[1.04] tracking-[-0.045em] text-black">
                Let us support your next space or project.
              </h2>
            </div>

            <div className="sweep rounded-[2.4rem] bg-black p-8 text-white shadow-2xl">
              <div className="logo-chip header-logo-chip w-fit">
                <span className="logo-crop logo-crop-header">
                  <img src="/images/terren-logo.png" alt="Terren logo" />
                </span>
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <p className="gold-label">Email</p>
                  <p className="mt-2 text-xl font-black">info@terrenintl.com</p>
                </div>

                <div>
                  <p className="gold-label">Phone</p>
                  <p className="mt-2 text-xl font-black">+966 53 905 7250</p>
                </div>

                <div>
                  <p className="gold-label">Location</p>
                  <p className="mt-2 text-xl font-black">Kingdom of Saudi Arabia</p>
                </div>
              </div>

              <a
                href="mailto:info@terrenintl.com"
                className="cta-btn cta-gold mt-9"
              >
                Send Inquiry
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}