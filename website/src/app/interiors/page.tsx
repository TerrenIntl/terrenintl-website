import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveals from "@/components/ScrollReveals";
import VrPortal from "@/components/VrPortal";
import CinematicHeroPortal from "@/components/CinematicHeroPortal";
import InteriorsGallery3D from "@/components/InteriorsGallery3DLoader";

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
    text: "Space planning, mood boards and material direction.",
  },
  {
    number: "02",
    title: "3D Visualization",
    text: "Photorealistic visuals of the finished space.",
  },
  {
    number: "03",
    title: "Fit-Out Works",
    text: "Ceilings, partitions, joinery and final site delivery.",
  },
  {
    number: "04",
    title: "Shop Drawings",
    text: "Plans, elevations and finish notes for site coordination.",
  },
  {
    number: "05",
    title: "Gypsum & Decor",
    text: "Decorative wall panels, ceiling details and features.",
  },
  {
    number: "06",
    title: "VR Walkthrough",
    text: "A 360-degree spatial review before execution.",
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
        <ScrollReveals />
        {/* SIGNATURE MOMENT 1 — Hero Portal Entrance */}
        <CinematicHeroPortal />

        {/* FEATURED WALKTHROUGH VIDEO — real 3D render flythrough */}
        <section className="ih-video-section">
          {/* Fallback image sits behind the video, so if the video is
              slow or missing this area still shows real work rather
              than an empty black void. */}
          <img
            src="/images/portfolio/jawad-exterior-1.jpg"
            alt=""
            aria-hidden="true"
            className="ih-video-fallback"
          />
          <video
            className="ih-video-el"
            src="/videos/exterior-gf-walkthrough.mp4"
            poster="/videos/walkthrough-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="3D architectural walkthrough render"
          />
          <div className="ih-video-scrim" />
          <div className="ih-video-label">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#d7a84f]">Real 3D Render</p>
            <p className="mt-2 text-sm text-white/70">Exterior & ground floor walkthrough</p>
          </div>
        </section>

        {/* SIGNATURE MOMENT 5 — VR architectural portal */}
        <section
          id="vr"
          className="gsap-reveal cine-vr-section relative overflow-hidden bg-black py-28 text-white"
        >
          <div className="absolute inset-0 cine-vr-bg">
            <img
              src="/images/living-space.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
            <div className="vr-perspective-grid" aria-hidden="true" />
          </div>

          <div className="container-shell relative">
            <div className="mx-auto max-w-3xl text-center gsap-heading-group">
              <p className={`${labelGold} gsap-heading-eyebrow`}>Immersive Review</p>

              <h2 className={`${interiorTitle} mt-5 gsap-heading-title`}>
                VR walkthrough experience.
              </h2>

              <p className="section-copy mt-6 text-white/68 gsap-heading-sub">
                Photos and drawings only tell you so much. A 360-degree walkthrough lets clients feel the scale and light of a space before a single wall goes up. Step inside directly below, or scan the QR code to open it on your own device.
              </p>
            </div>

            <div className="vr-portal-outer mx-auto mt-14 max-w-5xl gsap-reveal">
              <div className="vr-portal-panel">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                  <VrPortal
                    tourUrl={vrUrl}
                    thumbnailUrl="/images/living-space.png"
                    title="Terren Interiors — Sample 360 Tour"
                  />

                  <div className="text-center lg:text-left">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">Scan to View</p>
                    <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] text-white">
                      Sample 360 Tour
                    </h3>

                    <div className="mt-6 flex justify-center lg:justify-start">
                      <div className="vr-qr-frame">
                        <img
                          src="/images/vr-qr.png"
                          alt="VR Walkthrough QR Code"
                          className="h-36 w-36 object-contain"
                        />
                      </div>
                    </div>

                    <a
                      href={vrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-btn cta-gold mt-6 inline-flex"
                    >
                      Open in New Tab
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-3 gsap-reveal-stagger">
              {[
                "Room-by-room clarity",
                "Faster design approvals",
                "Better finish confidence",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur"
                >
                  <p className="text-sm font-black text-[#d7a84f]">
                    0{index + 1}
                  </p>
                  <p className="mt-3 font-black leading-6 text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SIGNATURE MOMENT 3 — Selected Works as a pinned spatial gallery */}
        <section className="cine-gallery-wrap">
          <div className="cine-gallery-stage">
            <InteriorsGallery3D />

            <div className="cine-gallery-intro">
              <p className="cine-label">Our Work</p>
              <h2 className="cine-gallery-heading">
                Real spaces. Real visual direction.
              </h2>
            </div>

            <div className="cine-gallery-hint" aria-hidden="true">
              Drag to explore
            </div>
          </div>
        </section>

        {/* SIGNATURE MOMENT 4 — Living Space: enter the room */}
        <section className="cine-room-wrap">
          <div className="cine-room-stage">
            <div className="cine-room-frame">
              <img
                src="/images/living-space.png"
                alt="Living space interior by Terren"
                className="cine-room-image"
              />
              <div className="cine-room-vignette" />
            </div>

            <div className="cine-room-caption">
              <p className="cine-label">Living Spaces</p>
              <p className="cine-room-text">
                Feature walls, seating layouts, accent lighting and furniture balance, resolved as one space.
              </p>
            </div>
          </div>
        </section>

        {/* SIGNATURE MOMENT 2 — layered editorial statement */}
        <section className="cine-statement">
          {/* Depth 1 — ghost typography, furthest back */}
          <span className="cine-ghost-word" aria-hidden="true">INTERIORS</span>

          <div className="container-shell cine-statement-inner">
            {/* Depth 2 — supporting image, sits between the layers */}
            <div className="cine-statement-image gsap-image-curtain">
              <img
                src="/images/residential-suite.png"
                alt="Terren residential interior detail"
              />
            </div>

            {/* Depth 4 — foreground typography, overlaps the image edge */}
            <div className="cine-statement-copy gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>Who We Are</p>

              <h2 className="cine-statement-heading gsap-heading-title">
                Interiors that feel complete before the first day on site.
              </h2>

              <p className="cine-statement-text gsap-heading-sub">
                Design, drawings and site execution under one accountable process — from first sketch to final walkthrough, across Riyadh, Jeddah and Khobar.
              </p>

              <div className="cine-statement-tags gsap-reveal-stagger">
                {["Design clarity", "Buildable details", "Seamless delivery"].map(
                  (item) => (
                    <span key={item} className="cine-statement-tag">
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES — editorial architectural index */}
        <section className="cine-services gsap-reveal">
          <div className="container-shell">
            <div className="mb-16 max-w-3xl gsap-heading-group">
              <p className={`${labelGold} gsap-heading-eyebrow`}>What We Do</p>
              <h2 className={`${interiorTitle} mt-5 gsap-heading-title`}>
                Integrated interior design and fit-out services.
              </h2>
              <p className="section-copy mt-6 text-white/65 gsap-heading-sub">
                Six disciplines, one continuous handoff.
              </p>
            </div>

            <div className="cine-services-index">
              {services.map((service) => (
                <div key={service.title} className="cine-service-row">
                  <span className="cine-service-num">{service.number}</span>

                  <div className="cine-service-body">
                    <h3 className="cine-service-title">{service.title}</h3>
                    <p className="cine-service-text">{service.text}</p>
                  </div>

                  <span className="cine-service-rule" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT JOURNEY — continuous drawn timeline */}
        <section className="cine-journey gsap-reveal">
          <div className="container-shell">
            <div className="mb-16 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>Project Journey</p>
              <h2 className={`${interiorTitle} mt-5 text-black gsap-heading-title`}>
                A clean process from idea to handover.
              </h2>
              <p className="section-copy mt-6 text-black/68 gsap-heading-sub">
                A structured workflow keeps design decisions visible and site work moving with fewer delays.
              </p>
            </div>

            <div className="cine-journey-track">
              {/* The line the steps sit on — drawn progressively on scroll */}
              <div className="cine-journey-line" aria-hidden="true">
                <span className="cine-journey-line-fill" />
              </div>

              <div className="cine-journey-steps">
                {journey.map((item) => (
                  <div key={item.step} className="cine-journey-step">
                    <span className="cine-journey-dot" aria-hidden="true" />
                    <p className="cine-journey-num">{item.step}</p>
                    <h3 className="cine-journey-title">{item.title}</h3>
                    <p className="cine-journey-text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DINING & KITCHEN — offset architectural composition */}
        <section className="cine-dining gsap-reveal">
          <div className="cine-dining-image gsap-image-curtain">
            <img
              src="/images/dining-kitchen.png"
              alt="Dining and kitchen interior design by Terren"
            />
            <div className="cine-dining-vignette" />
          </div>

          <div className="cine-dining-copy gsap-heading-group">
            <p className={`${labelGold} gsap-heading-eyebrow`}>Social &amp; Functional Zones</p>

            <h2 className="cine-dining-heading gsap-heading-title">
              Dining and kitchen spaces designed as the heart of the home.
            </h2>

            <p className="cine-dining-text gsap-heading-sub">
              The strongest interiors connect beauty with routine — the same attention to storage, lighting and everyday movement as the rooms meant to impress.
            </p>

            <div className="cine-dining-tags gsap-reveal-stagger">
              {[
                "Table proportions",
                "Counter workflow",
                "Appliance zones",
                "Lighting scenes",
              ].map((item) => (
                <span key={item} className="cine-dining-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL SCENE — calm design philosophy */}
        <section className="cine-finale gsap-reveal">
          <div className="container-shell">
            <div className="cine-finale-inner gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>Why Terren</p>

              <h2 className="cine-finale-heading gsap-heading-title">
                A design-and-build mindset for premium fit-out delivery.
              </h2>

              <div className="cine-finale-rule" />

              <p className="cine-finale-text gsap-heading-sub">
                Design taste is common. Following through on it — keeping the approved details intact through months of site work — is where most fit-out partners fall short.
              </p>

              <div className="cine-finale-list gsap-reveal-stagger">
                {whyTerren.map((item) => (
                  <p key={item} className="cine-finale-item">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}