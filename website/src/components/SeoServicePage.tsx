import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Point = {
  title: string;
  text: string;
};

type SeoServicePageProps = {
  theme: "interior" | "engineering";
  label: string;
  title: string;
  intro: string;
  points: Point[];
  projectNeeds: string[];
  serviceAreas: string[];
  backHref: string;
  backLabel: string;
};

export default function SeoServicePage({
  theme,
  label,
  title,
  intro,
  points,
  projectNeeds,
  serviceAreas,
  backHref,
  backLabel,
}: SeoServicePageProps) {
  const isInterior = theme === "interior";

  return (
    <>
      <SiteHeader />

      <main className={isInterior ? "bg-[#fbf4e8] text-black" : "bg-[#050505] text-white"}>
        <section className={isInterior ? "light-section py-24 text-black" : "dark-section py-24 text-white"}>
          <div className="container-shell">
            <p
              className={
                isInterior
                  ? "text-base font-black uppercase tracking-[0.2em] text-black/65"
                  : "text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]"
              }
            >
              {label}
            </p>

            <h1 className="mt-6 max-w-5xl text-[clamp(2.25rem,4.6vw,4.4rem)] font-black leading-[1.02] tracking-[-0.045em]">
              {title}
            </h1>

            <p className={isInterior ? "section-copy mt-7 max-w-4xl text-black/70" : "section-copy mt-7 max-w-4xl text-white/68"}>
              {intro}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href={backHref} className={isInterior ? "cta-btn cta-dark" : "cta-btn cta-gold"}>
                {backLabel}
              </Link>

              <Link href="/#contact" className={isInterior ? "cta-btn cta-gold" : "cta-btn cta-outline"}>
                Contact Terren
              </Link>
            </div>
          </div>
        </section>

        <section className={isInterior ? "bg-[#fbf4e8] py-24 text-black" : "bg-[#0d0d0d] py-24 text-white"}>
          <div className="container-shell">
            <div className="mb-12 max-w-3xl">
              <p
                className={
                  isInterior
                    ? "text-base font-black uppercase tracking-[0.2em] text-black/65"
                    : "text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]"
                }
              >
                Service Scope
              </p>

              <h2 className="mt-5 text-[clamp(1.85rem,3.2vw,3.05rem)] font-black leading-[1.08] tracking-[-0.035em]">
                What this service includes.
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {points.map((point) => (
                <div
                  key={point.title}
                  className={isInterior ? "light-card soft-card p-6" : "dark-card soft-card p-6"}
                >
                  <h2 className="text-xl font-black">{point.title}</h2>
                  <p className={isInterior ? "mt-3 leading-7 text-black/64" : "mt-3 leading-7 text-white/62"}>
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={isInterior ? "bg-[#f4e7d2] py-24 text-black" : "bg-black py-24 text-white"}>
          <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p
                className={
                  isInterior
                    ? "text-base font-black uppercase tracking-[0.2em] text-black/65"
                    : "text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]"
                }
              >
                Project Needs
              </p>

              <h2 className="mt-5 text-[clamp(1.85rem,3.2vw,3.05rem)] font-black leading-[1.08] tracking-[-0.035em]">
                Common requirements we support.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {projectNeeds.map((item) => (
                <div
                  key={item}
                  className={isInterior ? "soft-card border border-black/10 bg-white/75 p-5" : "dark-card soft-card p-5"}
                >
                  <p className="font-black">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={isInterior ? "bg-[#fbf4e8] py-20 text-black" : "dark-section py-20 text-white"}>
          <div className="container-shell">
            <p
              className={
                isInterior
                  ? "text-base font-black uppercase tracking-[0.2em] text-black/65"
                  : "text-base font-black uppercase tracking-[0.2em] text-[#d7a84f]"
              }
            >
              Service Area
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className={
                    isInterior
                      ? "rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-bold text-black/70"
                      : "rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white/72"
                  }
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