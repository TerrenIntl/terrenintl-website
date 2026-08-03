import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroAnimation from "@/components/HeroAnimation";
import HeroInteractions from "@/components/HeroInteractions";
import ScrollReveals from "@/components/ScrollReveals";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://terrenintl.com/",
    languages: {
      en: "https://terrenintl.com/",
      ar: "https://terrenintl.com/ar/",
    },
  },
};

const services = [
  {
    title: "Interior Design & Fit-Out",
    href: "/interiors/",
    image: "/images/interior-hero.png",
    text: "From first concept to final walkthrough: 3D visuals, material selection, shop drawings and fit-out coordination for refined residential and commercial spaces.",
    button: "Interiors",
    tags: [
      "Interior Design",
      "Fit-Out Works",
      "3D Visualization",
      "VR Walkthrough",
      "Shop Drawings",
    ],
  },
  {
    title: "Engineering & Survey Services",
    href: "/engineering/#survey",
    image: "/images/service-topographic-survey.jpg",
    text: "Terrain data, climate inputs, flood risk and thermal inspection — the technical groundwork infrastructure, oil and gas, mining and industrial projects need before a single design decision gets made.",
    button: "View Survey Services",
    tags: [
      "Topography Survey",
      "Climate Data",
      "Hydrology",
      "Drone IR",
      "Slope Stabilization",
    ],
  },
  {
    title: "Construction, Supply & Site Support",
    href: "/engineering/",
    image: "/images/hero-worker-plant.png",
    text: "Civil and electrical works, material sourcing and the right workforce on site — the execution side of a project, handled for contractors, consultants and developers.",
    button: "Project Support",
    tags: [
      "Civil Works",
      "Electrical Works",
      "Material Supply",
      "Manpower Support",
      "Project Support",
    ],
  },
];

const surveyQuickLinks = [
  {
    title: "Topography Survey",
    href: "/engineering/topographic-survey/",
  },
  {
    title: "Meteorological & Climate Data",
    href: "/engineering/meteorological-climate-data-support/",
  },
  {
    title: "Hydrology & Flood Risk",
    href: "/engineering/hydrological-flood-risk-studies/",
  },
  {
    title: "Drone IR Thermography",
    href: "/engineering/drone-ir-thermography/",
  },
  {
    title: "Slope Stabilization",
    href: "/engineering/slope-stabilization/",
  },
];

const capabilityCards = [
  {
    title: "Visualize",
    text: "Concepts, 3D visuals and VR walkthroughs that let you see a space before a single wall is built.",
  },
  {
    title: "Survey",
    text: "Terrain, hydrology, climate and thermal data — the technical picture a project needs before ground gets broken.",
  },
  {
    title: "Deliver",
    text: "Civil works, electrical works, materials and manpower, coordinated so a project actually gets finished, not just started.",
  },
];

const trustPoints = [
  "Interior Design",
  "3D & VR Visualization",
  "Engineering Survey Services",
  "Topography Survey",
  "Hydrology & Flood Risk",
  "Drone IR Thermography",
  "Civil & Electrical Works",
  "Material Supply",
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#050505] text-white">
        <ScrollReveals />
        {/* HERO — STAGE 1: logo + headline only */}
        <section className="relative min-h-[88vh] overflow-hidden border-b border-white/10">
          <div className="hero-parallax-bg" id="hero-parallax-bg">
            <img
              src="/images/interior-hero.png"
              alt=""
              aria-hidden="true"
              className="hero-bg-layer hero-bg-layer-a"
            />
            <img
              src="/images/hero-worker-plant.png"
              alt=""
              aria-hidden="true"
              className="hero-bg-layer hero-bg-layer-b"
            />
            <img
              src="/images/service-drone-ir-thermography.jpg"
              alt=""
              aria-hidden="true"
              className="hero-bg-layer hero-bg-layer-c"
            />
          </div>

          <div className="absolute inset-0 hero-scrim" />
          <div className="hero-light-drift" aria-hidden="true" />
          <div className="hero-tech-grid" aria-hidden="true" />
          <div className="absolute inset-0 hero-glow-accent bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.20),transparent_30%)]" />

          <HeroAnimation />
          <HeroInteractions />

          <div className="container-shell relative hero-shell-solo" id="hero-tilt-content">
            <p className="gold-label hero-anim-eyebrow">Interiors • Survey • Project Support</p>

            <h1 className="hero-title-solo mt-8 max-w-4xl">
              <span className="hero-anim-line">
                <span className="hero-anim-line-inner">
                  Spaces designed with <span className="word-accent">intention.</span>
                </span>
              </span>
              <span className="hero-anim-line">
                <span className="hero-anim-line-inner">
                  Sites managed with <span className="word-accent">discipline.</span>
                </span>
              </span>
            </h1>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row hero-anim-cta">
              <Link href="/interiors/" className="cta-btn cta-gold cta-shine">
                Interiors
              </Link>

              <Link href="/engineering/#survey" className="cta-btn cta-outline">
                Engineering Services
              </Link>
            </div>
          </div>

        </section>

        {/* OUR SERVICES */}
        <section className="dark-section gsap-reveal py-24">
          <div className="container-shell">
            <div className="mb-14 max-w-4xl gsap-heading-group">
              <p className="gold-label gsap-heading-eyebrow">Our Services</p>

              <h2 className="section-title mt-5 gsap-heading-title">
                Spaces, sites, and everything technical in between.
              </h2>

              <p className="section-copy mt-6 muted-light gsap-heading-sub">
                Whether the job is a living room or a job site, Terren works in three lanes: interior design and fit-out, engineering and survey work, and the construction resources — civil, electrical, materials, manpower — that keep a project moving.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3 gsap-reveal-stagger">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="service-card-gold group relative isolate min-h-[520px] overflow-hidden rounded-[2.4rem] border border-white/10 bg-black shadow-2xl"
                >
                  <div className="absolute inset-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="gsap-card-parallax h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/56 transition duration-500 group-hover:bg-black/46" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10" />
                  </div>

                  <div className="relative flex min-h-[520px] flex-col justify-between p-7">
                    <div>
                      <p className="gold-label">Service</p>

                      <h3 className="mt-5 max-w-md text-[clamp(1.45rem,2.3vw,2.2rem)] font-black leading-[1.08] tracking-[-0.03em] text-white">
                        {service.title}
                      </h3>

                      <p className="mt-5 max-w-md text-sm leading-7 text-white/76">
                        {service.text}
                      </p>
                    </div>

                    <div>
                      {service.title === "Engineering & Survey Services" ? (
                        <>
                          <div className="mb-6 grid gap-2">
                            {surveyQuickLinks.map((link) => (
                              <Link
                                key={link.title}
                                href={link.href}
                                className="group/link flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-bold text-white/78 backdrop-blur transition hover:border-[#d7a84f]/60 hover:bg-[#d7a84f] hover:text-black"
                              >
                                <span>{link.title}</span>
                                <span className="text-[#d7a84f] transition group-hover/link:text-black">
                                  →
                                </span>
                              </Link>
                            ))}
                          </div>

                          <Link href={service.href} className="cta-btn cta-gold">
                            Survey Services
                          </Link>
                        </>
                      ) : (
                        <>
                          <div className="mb-7 flex flex-wrap gap-2">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-2 text-xs font-bold text-white/72 backdrop-blur"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <Link href={service.href} className="cta-btn cta-gold">
                            {service.button}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="bg-white gsap-reveal py-24 text-black">
          <div className="container-shell grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start gsap-heading-group">
            <div>
              <p className="dark-label gsap-heading-eyebrow">About Terren</p>

              <h2 className="section-title mt-5 text-black gsap-heading-title">
                Built in Saudi Arabia.
              </h2>
            </div>

            <div>
              <div className="gsap-heading-sub">
                <p className="section-copy text-black/70">
                  Terren works both ends of the project spectrum: refined interior spaces on one side, technical survey and industrial construction support on the other — held to the same standard of precision throughout.
                </p>

                <p className="section-copy mt-6 text-black/70">
                  That means real coordination between design and execution, straightforward communication with clients, and follow-through that doesn't change based on project size. Our teams work across Riyadh, Jeddah, Dammam, Khobar and Jubail, and on select regional projects beyond Saudi Arabia.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  {trustPoints.map((point) => (
                    <span
                      key={point}
                      className="rounded-full border border-black/10 bg-[#fbf4e8] px-5 py-3 text-sm font-bold text-black/68"
                    >
                      {point}
                  </span>
                ))}
              </div>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-2 gsap-reveal-stagger">
                {[
                  {
                    title: "Clear Visuals",
                    text: "See the space in 3D and VR before a single material order goes out.",
                  },
                  {
                    title: "Reliable Data",
                    text: "Field-verified terrain, climate and hydrology data, not assumptions.",
                  },
                  {
                    title: "Project Readiness",
                    text: "The materials and workforce lined up before they're needed, not after.",
                  },
                  {
                    title: "Saudi Arabia Focus",
                    text: "Deep familiarity with Saudi project conditions, regulations and terrain.",
                  },
                ].map((item) => (
                  <div key={item.title} className="light-card soft-card p-6">
                    <h3 className="text-xl font-black text-black">
                      {item.title}
                    </h3>
                    <p className="mt-3 leading-7 text-black/62">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="light-section gsap-reveal py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end gsap-heading-group">
              <div>
                <p className="dark-label gsap-heading-eyebrow">Capabilities</p>

                <h2 className="section-title mt-5 text-black gsap-heading-title">
                  Visualize. Survey. Deliver.
                </h2>
              </div>

              <p className="section-copy text-black/68 gsap-heading-sub">
                Design clarity, technical accuracy and execution readiness — most firms are strong in one of these. Terren was built to hold all three under one roof.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 gsap-reveal-stagger">
              {capabilityCards.map((item) => (
                <div key={item.title} className="light-card soft-card p-8">
                  <span className="icon-chip mb-7">◆</span>

                  <h3 className="text-3xl font-black tracking-[-0.04em] text-black">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-7 text-black/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="gold-section gsap-reveal py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="gsap-heading-group">
              <p className="dark-label gsap-heading-eyebrow">Contact</p>

              <h2 className="section-title mt-5 text-black gsap-heading-title">
                Let’s discuss your next project.
              </h2>

              <p className="section-copy mt-6 max-w-3xl text-black/70 gsap-heading-sub">
                Share your requirement and our team will review the service
                type, project scope and location before responding.
              </p>

              <div className="mt-10 rounded-[2rem] bg-black p-7 text-white shadow-2xl gsap-reveal-left">
                <div className="space-y-6">
                  <div>
                    <p className="gold-label">Email</p>
                    <p className="mt-2 text-lg font-black">
                      info@terrenintl.com
                    </p>
                  </div>

                  <div>
                    <p className="gold-label">Phone</p>
                    <p className="mt-2 text-lg font-black">
                      +966 59 199 2865 / +966 53 185 0685
                    </p>
                  </div>

                  <div>
                    <p className="gold-label">Location</p>
                    <p className="mt-2 text-lg font-black">
                      Kingdom of Saudi Arabia
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <form
            action="https://formspree.io/f/xeebbrdr"
            method="POST"
            className="rounded-[2.4rem] border border-black/10 bg-white p-7 shadow-2xl gsap-reveal-right"
            >
              <input
              type="hidden"
              name="_subject"
              value="New Terren Website Inquiry"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    Name
                  </label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    Company
                  </label>
                  <input
                    name="company"
                    type="text"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    Email
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    Phone
                  </label>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    Project Location
                  </label>
                  <input
                    name="project-location"
                    type="text"
                    placeholder="Saudi Arabia / Regional"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition placeholder:text-black/35 focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    Service Required
                  </label>
                  <select
                    required
                    name="service-required"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select service
                    </option>
                    <option>Interior Design & Fit-Out</option>
                    <option>3D Visualization / VR Walkthrough</option>
                    <option>Topography Survey</option>
                    <option>Meteorological & Climate Data Support</option>
                    <option>Hydrological & Flood Risk Studies</option>
                    <option>Drone IR Thermography</option>
                    <option>Slope Stabilization</option>
                    <option>Civil Works</option>
                    <option>Electrical Works</option>
                    <option>Material Supply</option>
                    <option>Manpower Support</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows={6}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                />
              </div>

              <button type="submit" className="cta-btn cta-dark mt-7 w-full">
                Send Inquiry
              </button>

              <p className="mt-5 text-center text-sm leading-6 text-black/50">
                Your inquiry will be reviewed by Terren and followed up through
                the contact details provided.
              </p>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}