import Link from "next/link";
import { Breadcrumbs, FaqList, SectionHead } from "@/components/Blocks";
import JsonLd from "@/components/JsonLd";
import { QuoteSection } from "@/components/Quote";
import ServiceMotif from "@/components/ServiceMotif";
import { SERVICE_PATHS, localePath, locationPath } from "@/content/site";
import type { Content, Location } from "@/content/types";
import { faqSchema, serviceSchema } from "@/lib/schema";

export default function LocationView({
  content,
  location,
}: {
  content: Content;
  location: Location;
}) {
  const { locale, services, ui } = content;
  const path = locationPath(location.slug);
  const others = content.locations.filter((item) => item.slug !== location.slug);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: location.h1,
          serviceType: services.map((service) => service.name).join(", "),
          description: location.metaDescription,
          offers: services.map((service) => service.name),
          path: localePath(locale, path),
          cities: location.cities,
        })}
      />
      <JsonLd data={faqSchema(location.faqs)} />

      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs
            content={content}
            name={location.name}
            path={path}
            parent={{ name: ui.locations, path: "/locations/" }}
          />
          <h1>{location.h1}</h1>
          <p className="lede">{location.lede}</p>
          <div className="actions">
            <a href="#quote" className="button button-brass">
              {ui.quote}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div className="prose">
            <h2>{location.introTitle}</h2>
            {location.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="panel">
            <h3>{ui.areas}</h3>
            <ul className="tags">
              {location.cities.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section-dark">
        <div className="shell">
          <SectionHead title={`${ui.services}: ${location.name}`} />
          <ul className="location-services">
            {services.map((service) => (
              <li key={service.key}>
                <Link href={localePath(locale, SERVICE_PATHS[service.key])}>
                  <ServiceMotif service={service.key} />
                  <span>
                    <span className="mega-no">{service.number}</span>
                    <strong>{service.name}</strong>
                    <small>{location.services[service.key]}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-sheet">
        <div className="shell">
          <SectionHead title={location.conditionsTitle} />
          <ul className="card-grid card-grid-three">
            {location.conditions.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div>
            <SectionHead title={location.faqTitle} />
            <ul className="area-links">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={localePath(locale, locationPath(other.slug))}>
                    <strong>{other.name}</strong>
                    <span>{other.cities.join(" · ")}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href={localePath(locale, "/locations/")}>
                  <strong>{content.regions.allLink}</strong>
                </Link>
              </li>
            </ul>
          </div>
          <FaqList items={location.faqs} />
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
