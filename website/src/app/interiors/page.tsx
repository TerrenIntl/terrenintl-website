import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const pageTitle = "Terren Interiors | Interior Design & Fit-Out Works";
const pageDescription =
  "Terren Interiors provides concept design, 3D visualization, fit-out works, shop drawings, gypsum and decor, and VR walkthrough review for refined residential and commercial interiors.";
const pageUrl = "https://terrenintl.com/interiors/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: {
      en: pageUrl,
      ar: "https://terrenintl.com/ar/interiors/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "Terren",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

const vrUrl = "https://www.keypano.com/v/8v94_487d7a746-1776270418.html";

const labelDark =
  "text-sm font-black uppercase tracking-[0.22em] text-black/65";

const labelGold =
  "text-sm font-black uppercase tracking-[0.22em] text-[#d7a84f]";

const interiorTitle =
  "text-[clamp(1.55rem,2.8vw,2.55rem)] font-black leading-[1.12] tracking-[-0.028em]";

const services = [
  {
    number: "01",
    title: "Concept Design",
    text: "Space planning, mood boards, material direction and design language before physical work begins.",
  },
  {
    number: "02",
    title: "3D Visualization",
    text: "Photorealistic visuals that clarify ambience, proportions, finishes, furniture and lighting.",
  },
  {
    number: "03",
    title: "Fit-Out Works",
    text: "Execution coordination for ceilings, partitions, joinery, wall finishes, cladding and final site delivery.",
  },
  {
    number: "04",
    title: "Shop Drawings",
    text: "Plans, elevations, dimensions, details and finish notes prepared for site coordination.",
  },
  {
    number: "05",
    title: "Gypsum & Decor",
    text: "Classical and modern gypsum features, decorative wall panels, ceiling details and ornamental elements.",
  },
  {
    number: "06",
    title: "VR Walkthrough",
    text: "A 360-degree spatial review that supports faster approvals and fewer changes during execution.",
  },
];

const journey = [
  {
    step: "01",
    title: "Discover",
    text: "Brief, site review and budget direction.",
  },
  {
    step: "02",
    title: "Concept",
    text: "Layout, mood and key design decisions.",
  },
  {
    step: "03",
    title: "Visualize",
    text: "3D views and VR walkthrough review.",
  },
  {
    step: "04",
    title: "Detail",
    text: "Drawings, dimensions and finish schedules.",
  },
  {
    step: "05",
    title: "Build",
    text: "Site coordination, fit-out and quality checks.",
  },
  {
    step: "06",
    title: "Handover",
    text: "Final review, snagging and close-out.",
  },
];

const selectedWorks = [
  {
    title: "Residential Suite",
    image: "/images/residential-suite.png",
    text: "A calm private zone with layered headboard detailing, wardrobe planning, soft lighting and a refined material palette.",
  },
  {
    title: "Wet Areas & Storage",
    image: "/images/wet-area.png",
    text: "Tile alignment, vanity placement, mirror lighting, niche coordination and concealed storage planned before execution.",
  },
  {
    title: "Living Spaces",
    image: "/images/living-space.png",
    text: "Feature walls, seating layouts, curtain detailing, accent lighting and furniture balance brought together as one space.",
  },
];

const whyTerren = [
  "Clear design direction",
  "Buildable documentation",
  "Finish sensitivity",
  "Coordinated execution",
  "Digital review tools",
  "Client-first process",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Interior Design & Fit-Out",
  "description": "Concept design, 3D visualization, fit-out works, shop drawings, gypsum and decor, and VR walkthrough review for refined residential and commercial interiors.",
  "url": "https://terrenintl.com/interiors/",
  "provider": {
    "@type": "Organization",
    "name": "Terren",
    "url": "https://terrenintl.com"
  },
  "areaServed": "SA"
};

export default function InteriorsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <SiteHeader />

      <main className="bg-[#fbf4e8] text-black">
        {/* HERO */}
        <section
          className="animate-hero relative min-h-[92vh] overflow-hidden border-b border-black/10"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(251,244,232,0.97) 0%, rgba(251,244,232,0.88) 38%, rgba(20,14,9,0.36) 72%, rgba(0,0,0,0.62) 100%), url('/images/interior-hero.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(215,168,79,0.22),transparent_28%),radial-gradient(circle_at_85%_70%,rgba(255,255,255,0.24),transparent_30%)]" />

          <div className="container-shell relative grid min-h-[92vh] items-center py-24 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-3xl">
              <p className={labelDark}>Interior Design & Fit-Out</p>

              <h1 className="mt-8 text-[clamp(2.2rem,4.4vw,3.95rem)] font-black leading-[1.02] tracking-[-0.04em] text-black">
                Spaces planned with intention.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-black/70">
                A space rarely turns out the way you imagined it — unless someone maps every layout, material and light source before construction starts. That's the discipline Terren brings to every interior.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href="#selected-works" className="cta-btn cta-dark">
                  View Works
                </a>
                <a href="#vr" className="cta-btn cta-gold">
                  VR Walkthrough
                </a>
              </div>
            </div>

            <div className="hidden justify-end lg:flex">
              <div className="max-w-sm rounded-[2.4rem] border border-white/35 bg-white/20 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-xs font-black uppercase tracking-[0.28em] text-black/60">
                  Design Clarity
                </p>
                <p className="mt-5 text-3xl font-black leading-tight tracking-[-0.05em] text-black">
                  Buildable details.
                  <br />
                  Seamless delivery.
                </p>
                <div className="mt-6 h-px bg-gradient-to-r from-[#d7a84f] to-transparent" />
                <p className="mt-6 text-sm leading-7 text-black/62">
                  Every layout, material, lighting layer and finish detail is
                  coordinated so the final space matches the approved vision.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="scroll-reveal relative overflow-hidden bg-[#fbf4e8] py-24">
          <div className="absolute right-[-14rem] top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-[#d7a84f]/18 blur-3xl" />

          <div className="container-shell relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className={labelDark}>Who We Are</p>
              <h2 className={`${interiorTitle} mt-5 text-black`}>
                Interiors that feel complete before the first day on site.
              </h2>
            </div>

            <div className="rounded-[2.4rem] border border-black/10 bg-white/70 p-8 shadow-xl backdrop-blur-xl">
              <p className="section-copy text-black/70">
                Most interior projects lose something between the concept board and the finished room — a material substituted here, a detail simplified there. Terren closes that gap by keeping design, drawings and site execution under one accountable process, from first sketch to final walkthrough. Our interior design and fit-out projects span homes and commercial spaces across Riyadh, Jeddah and Khobar.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {["Design clarity", "Buildable details", "Seamless delivery"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-black/10 bg-[#f7ead4] p-5"
                    >
                      <p className="text-sm font-black uppercase tracking-[0.14em] text-black/70">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="scroll-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelGold}>What We Do</p>
              <h2 className={`${interiorTitle} mt-5`}>
                Integrated interior design and fit-out services.
              </h2>
              <p className="section-copy mt-6 text-white/65">
                Six disciplines, one continuous handoff — nothing gets lost translating a concept into something buildable.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="soft-card border border-white/10 bg-white/[0.055] p-7 backdrop-blur-xl"
                >
                  <span className="block h-[3px] w-8 rounded-full bg-[#d7a84f]" />
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/62">
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT JOURNEY */}
        <section className="scroll-reveal bg-[#f4e7d2] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className={labelDark}>Project Journey</p>
                <h2 className={`${interiorTitle} mt-5 text-black`}>
                  A clean process from idea to handover.
                </h2>
              </div>

              <p className="section-copy text-black/68">
                A structured workflow keeps design decisions visible,
                construction information accurate and site work moving with
                fewer delays.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
              {journey.map((item) => (
                <div
                  key={item.step}
                  className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                >
                  <p className="text-sm font-black text-[#b98731]">
                    {item.step}
                  </p>
                  <h3 className="mt-5 text-xl font-black text-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-black/58">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED WORKS */}
        <section
          id="selected-works"
          className="scroll-reveal bg-[#fbf4e8] py-24 text-black"
        >
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>Selected Interior Works</p>
              <h2 className={`${interiorTitle} mt-5 text-black`}>
                Real spaces. Real visual direction.
              </h2>
              <p className="section-copy mt-6 text-black/68">
                A few completed spaces, shown in enough detail to see how a concept actually holds up once it's built.
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-3">
              {selectedWorks.map((item) => (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-[2.2rem] border border-black/10 bg-white shadow-xl"
                >
                  <div className="relative h-[420px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-3xl font-black tracking-[-0.05em] text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-7">
                    <p className="leading-7 text-black/65">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DINING & KITCHEN */}
        <section className="scroll-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className={labelGold}>Social & Functional Zones</p>
              <h2 className={`${interiorTitle} mt-5`}>
                Dining and kitchen spaces designed as the heart of the home.
              </h2>
              <p className="section-copy mt-7 text-white/65">
                The strongest interiors connect beauty with routine. Dining and kitchen spaces get the same attention to storage, lighting and everyday movement as the rooms meant to impress.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Table proportions",
                  "Counter workflow",
                  "Appliance zones",
                  "Lighting scenes",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
                  >
                    <p className="font-bold text-white/78">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2.6rem] border border-[#d7a84f]/25 shadow-2xl">
              <img
                src="/images/dining-kitchen.png"
                alt="Dining and kitchen interior design"
                className="h-[560px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </section>

        {/* VR WALKTHROUGH */}
        <section
          id="vr"
          className="scroll-reveal bg-[#f4e7d2] py-24 text-black"
        >
          <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <p className={labelDark}>Immersive Review</p>

              <h2 className={`${interiorTitle} mt-5 text-black`}>
                VR walkthrough experience.
              </h2>

              <p className="section-copy mt-7 max-w-3xl text-black/68">
                Photos and drawings only tell you so much. A 360-degree walkthrough lets clients feel the scale and light of a space before a single wall goes up. Scan the QR code or open the walkthrough directly in a new tab.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {[
                  "Room-by-room clarity",
                  "Faster design approvals",
                  "Better finish confidence",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                  >
                    <p className="text-sm font-black text-[#b98731]">
                      0{index + 1}
                    </p>
                    <p className="mt-4 font-black leading-6 text-black">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2.6rem] border border-black/10 bg-white p-8 shadow-2xl">
              <p className={labelDark}>Scan to View</p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.045em] text-black">
                Sample 360 Tour
              </h3>

              <div className="mt-8 flex flex-col items-center gap-6">
                <div className="rounded-[2rem] border border-black/10 bg-[#fbf4e8] p-6 shadow-inner">
                  <img
                    src="/images/vr-qr.png"
                    alt="VR Walkthrough QR Code"
                    className="h-60 w-60 rounded-2xl object-contain"
                  />
                </div>

                <p className="max-w-sm text-center text-sm leading-6 text-black/58">
                  Scan the QR code or open the walkthrough directly.
                </p>

                <a
                  href={vrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn cta-dark"
                >
                  Open VR Walkthrough
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WHY TERREN */}
        <section className="scroll-reveal bg-[#fbf4e8] py-24 text-black">
          <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className={labelDark}>Why Terren</p>
              <h2 className={`${interiorTitle} mt-5 text-black`}>
                A design-and-build mindset for premium fit-out delivery.
              </h2>
              <p className="section-copy mt-7 text-black/68">
                Design taste is common. Following through on it — keeping the approved details intact through months of site work — is where most fit-out partners fall short. That consistency is what clients come back for.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {whyTerren.map((item) => (
                <div
                  key={item}
                  className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                >
                  <span className="block h-[3px] w-7 rounded-full bg-[#b98731]" />
                  <h3 className="mt-4 text-xl font-bold text-black">
                    {item}
                  </h3>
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