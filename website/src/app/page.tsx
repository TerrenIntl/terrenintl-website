import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const services = [
  {
    title: "Interior Design & Fit-Out",
    href: "/interiors/",
    image: "/images/interior-hero.png",
    text: "Residential and commercial interior design, concept development, 3D visualization, VR walkthroughs, material selection, shop drawings and fit-out coordination for refined spaces.",
    button: "Explore Interiors",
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
    text: "Technical survey support for site data, terrain understanding, climate inputs, hydrology, flood risk, drone IR inspection and slope-sensitive project decisions across infrastructure, oil and gas, mining, solar, industrial and construction projects.",
    button: "View Survey Services",
    tags: [
      "Topographic Survey",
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
    text: "Civil works, electrical works, industrial material supply, manpower support and project resource readiness for contractors, consultants, developers and industrial project teams.",
    button: "Explore Engineering",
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
    title: "Topographic Survey",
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
    text: "Interior concepts, 3D visuals, VR walkthroughs, material palettes and spatial direction before execution begins.",
  },
  {
    title: "Survey",
    text: "Topographic survey, terrain data, hydrology, climate inputs, drone IR thermography and slope review support.",
  },
  {
    title: "Support",
    text: "Fit-out coordination, civil works, electrical works, material supply, manpower support and project readiness.",
  },
];

const trustPoints = [
  "Interior Design",
  "3D & VR Visualization",
  "Engineering Survey Services",
  "Topographic Survey",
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
        {/* HERO */}
        <section className="relative min-h-[92vh] overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 hero-grid opacity-35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.20),transparent_30%),linear-gradient(135deg,#050505_0%,#101010_52%,#050505_100%)]" />

          <div className="container-shell relative hero-shell">
            <div>
              <p className="gold-label">Interiors • Survey • Project Support</p>

              <div className="mt-8">
                <div className="logo-chip hero-logo-chip sweep">
                  <span className="logo-crop logo-crop-hero">
                    <img src="/images/terren-logo.png" alt="Terren logo" />
                  </span>
                </div>
              </div>

              <h1 className="hero-title mt-10 max-w-5xl">
                Refined interiors. Reliable project support.
              </h1>

              <p className="section-copy mt-8 max-w-3xl muted-light">
                Terren supports projects across Saudi Arabia and selected
                regional markets through interior design, fit-out works, 3D
                visualization, VR walkthroughs, engineering survey services,
                civil works, electrical works, material supply and manpower
                support.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/interiors/" className="cta-btn cta-gold">
                  Explore Interiors
                </Link>

                <Link href="/engineering/#survey" className="cta-btn cta-outline">
                  Engineering Services
                </Link>
              </div>
            </div>

            <div className="hero-media float-soft">
              <div className="hero-media-badge">
                <p className="gold-label">Terren Capability</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Visualize", "Survey", "Support", "Supply"].map((item) => (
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

        {/* OUR SERVICES */}
        <section className="dark-section scroll-reveal py-24">
          <div className="container-shell">
            <div className="mb-14 max-w-4xl">
              <p className="gold-label">Our Services</p>

              <h2 className="section-title mt-5">
                Integrated support for spaces, sites and technical projects.
              </h2>

              <p className="section-copy mt-6 muted-light">
                Terren presents three clear service paths: interior design and
                fit-out for spaces, engineering survey services for technical
                site requirements, and project support for construction, supply
                and manpower needs.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group relative isolate min-h-[520px] overflow-hidden rounded-[2.4rem] border border-white/10 bg-black shadow-2xl"
                >
                  <div className="absolute inset-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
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
                            View All Survey Services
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

        {/* CAPABILITIES */}
        <section className="light-section scroll-reveal py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="dark-label">Capabilities</p>

                <h2 className="section-title mt-5 text-black">
                  Visualize. Survey. Support.
                </h2>
              </div>

              <p className="section-copy text-black/68">
                A practical workflow for clients who need design clarity,
                technical understanding and project readiness under one
                coordinated brand.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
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

        {/* ABOUT */}
        <section className="bg-white scroll-reveal py-24 text-black">
          <div className="container-shell grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <p className="dark-label">About Terren</p>

              <h2 className="section-title mt-5 text-black">
                Saudi Arabia-based support for spaces, sites and projects.
              </h2>
            </div>

            <div>
              <p className="section-copy text-black/70">
                Terren supports residential, commercial, industrial and
                infrastructure projects through interior design, fit-out works,
                3D visualization, VR walkthroughs, engineering survey services,
                topographic survey, hydrological and flood risk studies, drone
                IR thermography, slope stabilization, civil works, electrical
                works, material supply and manpower support.
              </p>

              <p className="section-copy mt-6 text-black/70">
                Our work is built around clear communication, practical
                coordination and reliable project support for clients across
                Saudi Arabia and selected regional project requirements.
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

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {[
                  {
                    title: "Clear Visuals",
                    text: "3D, VR and visual review before interior execution.",
                  },
                  {
                    title: "Reliable Data",
                    text: "Survey, terrain, hydrology, climate and inspection support.",
                  },
                  {
                    title: "Project Readiness",
                    text: "Materials, manpower and execution coordination.",
                  },
                  {
                    title: "Saudi Arabia Focus",
                    text: "Project support across Saudi Arabia and selected regional requirements.",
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

        {/* CONTACT */}
        <section id="contact" className="gold-section scroll-reveal py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="dark-label">Contact</p>

              <h2 className="section-title mt-5 text-black">
                Let’s discuss your next project.
              </h2>

              <p className="section-copy mt-6 max-w-3xl text-black/70">
                Share your requirement and our team will review the service
                type, project scope and location before responding.
              </p>

              <div className="mt-10 rounded-[2rem] bg-black p-7 text-white shadow-2xl">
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
                      +966 53 905 7250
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
              name="terren-inquiry"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              className="rounded-[2.4rem] border border-black/10 bg-white p-7 shadow-2xl"
            >
              <input type="hidden" name="form-name" value="terren-inquiry" />

              <p className="hidden">
                <label>
                  Do not fill this out:
                  <input name="bot-field" />
                </label>
              </p>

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
                    Phone / WhatsApp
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
                    <option>Topographic Survey</option>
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