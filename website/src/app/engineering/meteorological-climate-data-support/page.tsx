import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const pageTitle = "Meteorological & Climate Data Support";
const pageDescription =
  "Terren supports projects with meteorological and climate data inputs including weather monitoring, met station support, climate interpretation and technical reporting.";
const pageUrl =
  "https://terrenintl.com/engineering/meteorological-climate-data-support/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: {
      en: pageUrl,
      ar: "https://terrenintl.com/ar/engineering/meteorological-climate-data-support/",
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
  "Automatic weather station support",
  "Met mast and sensor coordination inputs",
  "Wind speed and wind direction monitoring support",
  "Temperature, humidity and pressure data support",
  "Rainfall and site exposure understanding",
  "Solar irradiance data support when required",
  "Data logger and telemetry coordination inputs",
  "Climate condition interpretation for planning",
  "Monthly or project-stage climate summaries",
];

const methods = [
  {
    title: "Site Condition Review",
    text: "Project requirements are reviewed to understand which weather and climate parameters may affect design, construction, monitoring or operations.",
  },
  {
    title: "Monitoring Input Coordination",
    text: "Support can include guidance for weather station, sensor, data logger and telemetry requirements depending on project needs.",
  },
  {
    title: "Data Review & Validation",
    text: "Collected or available climate information can be reviewed for consistency, relevance and usefulness for project teams.",
  },
  {
    title: "Reporting Support",
    text: "Climate and weather-related findings are organized into practical summaries that help technical teams understand site exposure and planning risks.",
  },
];

const deliverables = [
  "Site-specific weather and climate support summaries",
  "Temperature, humidity, pressure and rainfall data review",
  "Wind direction and wind speed monitoring support inputs",
  "Solar exposure and irradiance-related support when needed",
  "Climate condition interpretation for engineering planning",
  "Data review notes for project and consultant teams",
  "Monitoring coordination inputs for site-based data collection",
  "Project-facing reporting summaries for technical review",
];

const applications = [
  "Energy projects",
  "Open terrain sites",
  "Industrial projects",
  "Infrastructure planning",
  "Environmental review",
  "Remote site planning",
  "Long-term site understanding",
  "Construction planning",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Meteorological & Climate Data Support",
  "description": "Weather monitoring, met station support, climate interpretation and technical reporting for project planning.",
  "url": "https://terrenintl.com/engineering/meteorological-climate-data-support/",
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
              src="/images/service-meteorological-climate.jpg"
              alt="Meteorological and Climate Data Support"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.18),transparent_38%)]" />
          </div>

          <div className="container-shell relative flex min-h-[78vh] items-center py-24">
            <div className="max-w-4xl">
              <p className="gold-label">Engineering & Survey Services</p>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Meteorological & Climate Data Support
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76">
                Wind loads, rainfall patterns, temperature extremes — the climate a site sits in shapes what gets built there. Terren gathers and interprets that weather data so it stops being a guess and starts being an input.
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
                Weather data built for planning, not just archives.
              </h2>

              <p className="section-copy mt-6 text-white/70">
                Energy and infrastructure projects in particular live or die on climate assumptions made years before construction starts. Terren works with weather stations, sensors and monitoring data to build a clear picture of a site's exposure — wind, temperature, humidity, rainfall, solar conditions — and turns that into something planning and design teams can actually reference, not just a folder of raw numbers. This includes solar and wind project sites near Yanbu and Jubail, as well as infrastructure planning in Riyadh, Jeddah and Dammam.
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
              Weather and climate inputs arranged for project use.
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
              Technical scope under climate data support.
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
              Reporting outputs for planning and review.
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