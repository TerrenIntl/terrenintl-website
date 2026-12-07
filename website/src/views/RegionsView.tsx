import Link from "next/link";
import { Breadcrumbs } from "@/components/Blocks";
import { QuoteSection } from "@/components/Quote";
import { SERVICE_PATHS, localePath, locationPath } from "@/content/site";
import type { Content } from "@/content/types";

export default function RegionsView({ content }: { content: Content }) {
  const { regions, services, locale, ui } = content;

  return (
    <>
      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs content={content} name={ui.locations} path="/locations/" />
          <h1>{regions.h1}</h1>
          <p className="lede">{regions.lede}</p>
          <ul className="hero-links">
            {services.map((service) => (
              <li key={service.key}>
                <Link href={localePath(locale, SERVICE_PATHS[service.key])}>
                  <span className="mega-no">{service.number}</span>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell region-list">
          {regions.list.map((region) => (
            <article key={region.id} id={region.id}>
              <div>
                <h2>{region.name}</h2>
                <p className="region-cities">{region.cities.join(" · ")}</p>
              </div>
              <div>
                <p>{region.text}</p>
                {region.detail && (
                  <Link
                    href={localePath(locale, locationPath(region.detail))}
                    className="text-link"
                    aria-label={`${regions.detailLabel}: ${region.name}`}
                  >
                    {regions.detailLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <QuoteSection
        content={content}
        title={content.cta.title}
        text={content.cta.text}
        checklist={content.contact.tips}
      />
    </>
  );
}
