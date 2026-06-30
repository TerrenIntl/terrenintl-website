import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type LocationSeoPageProps = {
  locationName: string;
  label: string;
  title: string;
  intro: string;
  popularSearches: string[];
  serviceAreas: string[];
};

const services = [
  {
    title: "Interior Design & Fit-Out",
    text: "Concept design, 3D visualization, fit-out works, shop drawings, gypsum decor, material coordination and VR walkthrough review for residential and commercial spaces.",
    keywords: [
      "Interior Design",
      "Fit-Out Works",
      "3D Visualization",
      "Shop Drawings",
    ],
  },
  {
    title: "Engineering & Survey Services",
    text: "Topographic survey, UAV survey, RTK/PPK workflows, contours, orthophotos, CAD/GIS deliverables and road alignment survey support.",
    keywords: [
      "Topographic Survey",
      "UAV Survey",
      "RTK / PPK Survey",
      "CAD / GIS Deliverables",
    ],
  },
  {
    title: "Civil Works & Infrastructure",
    text: "Civil works, concrete works, foundations, equipment bases, earthworks, excavation, backfilling, drainage, paving and cable trench support.",
    keywords: [
      "Civil Works",
      "Earthworks",
      "Infrastructure",
      "Concrete Works",
    ],
  },
  {
    title: "Electrical Works",
    text: "Electrical project support including panel installation, cable laying, cable tray works, earthing, lighting, testing and maintenance support.",
    keywords: [
      "Electrical Works",
      "Cable Tray Works",
      "Panel Installation",
      "Earthing",
    ],
  },
  {
    title: "Material Supply",
    text: "Industrial material supply for oil and gas, petrochemical and construction projects including pipes, fittings, flanges, valves, cables, trays, safety materials and consumables.",
    keywords: [
      "Material Supply",
      "Oil & Gas Materials",
      "Piping Items",
      "Industrial Consumables",
    ],
  },
  {
    title: "Manpower & Project Support",
    text: "Skilled, semi-skilled, technical, supervisory, safety and general manpower support for industrial and construction project requirements.",
    keywords: [
      "Manpower Support",
      "Project Support",
      "Industrial Workforce",
      "Site Support",
    ],
  },
];

export default function LocationSeoPage({
  locationName,
  label,
  title,
  intro,
  popularSearches,
  serviceAreas,
}: LocationSeoPageProps) {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#050505] text-white">
        {/* HERO */}
        <section className="dark-section py-24 text-white">
          <div className="container-shell">
            <p className="text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]">
              {label}
            </p>

            <h1 className="mt-6 max-w-5xl text-[clamp(2.25rem,4.6vw,4.4rem)] font-black leading-[1.02] tracking-[-0.045em]">
              {title}
            </h1>

            <p className="section-copy mt-7 max-w-4xl text-white/68">
              {intro}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/interiors/" className="cta-btn cta-gold">
                Interiors
              </Link>

              <Link href="/engineering/" className="cta-btn cta-outline">
                Engineering
              </Link>

              <Link href="/#contact" className="cta-btn cta-outline">
                Contact Terren
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-[#0d0d0d] py-24 text-white">
          <div className="container-shell">
            <div className="mb-12 max-w-3xl">
              <p className="text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]">
                Services in {locationName}
              </p>

              <h2 className="mt-5 text-[clamp(1.85rem,3.2vw,3.05rem)] font-black leading-[1.08] tracking-[-0.035em]">
                Interiors, engineering, construction and material support.
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="dark-card soft-card p-6">
                  <h2 className="text-2xl font-black">{service.title}</h2>

                  <p className="mt-4 leading-7 text-white/62">
                    {service.text}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-bold text-white/70"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEARCH TERMS */}
        <section className="light-section py-24 text-black">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-base font-black uppercase tracking-[0.2em] text-black/65">
                Common Searches
              </p>

              <h2 className="mt-5 text-[clamp(1.85rem,3.2vw,3.05rem)] font-black leading-[1.08] tracking-[-0.035em]">
                Services people search for in {locationName}.
              </h2>

              <p className="section-copy mt-6 text-black/68">
                This page helps search engines understand the Terren services
                available for clients searching in {locationName} and nearby
                areas.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {popularSearches.map((item) => (
                <div
                  key={item}
                  className="soft-card border border-black/10 bg-white/75 p-5 shadow-sm"
                >
                  <p className="font-black text-black">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICE AREAS */}
        <section className="bg-black py-20 text-white">
          <div className="container-shell">
            <p className="text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]">
              Service Area
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white/72"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}