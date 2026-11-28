import Link from "next/link";
import { CtaBand, FaqList, SectionHead } from "@/components/Blocks";
import TerrainViewer from "@/components/demos/TerrainViewer";
import JsonLd from "@/components/JsonLd";
import { ContactLinks, QuoteCard } from "@/components/Quote";
import { SERVICE_PATHS, localePath, locationPath } from "@/content/site";
import type { Content } from "@/content/types";
import { faqSchema } from "@/lib/schema";

export default function HomeView({ content }: { content: Content }) {
  const { home, services, ui, locale } = content;
  const survey = services.find((service) => service.key === "survey")!;

  return (
    <>
      <section className="home-hero">
        <div className="shell home-hero-grid">
          <div>
            <p className="kicker">{home.kicker}</p>
            <h1>{home.headline}</h1>
            <p className="lede">{home.lede}</p>
            <ul className="points">
              {home.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="actions">
              <a href="#quote" className="button button-brass">
                {home.primary}
              </a>
              <a href="#services" className="button button-ghost">
                {home.secondary}
              </a>
            </div>
            <ContactLinks content={content} />
          </div>
          <div id="quote">
            <QuoteCard content={content} />
          </div>
        </div>
      </section>

      <JsonLd data={faqSchema(home.faqs)} />

      <section id="services" className="section">
        <div className="shell">
          <SectionHead title={home.servicesTitle} text={home.servicesIntro} />
          <div className="service-rows">
            {services.map((service) => {
              const href = localePath(locale, SERVICE_PATHS[service.key]);
              return (
                <article key={service.key} className="service-row">
                  <Link href={href} className="service-photo" tabIndex={-1} aria-hidden="true">
                    <img src={service.image} alt="" width={1600} height={900} loading="lazy" />
                  </Link>
                  <div className="service-text">
                    <h3>
                      <Link href={href}>{service.name}</Link>
                    </h3>
                    <p>{service.summary}</p>
                    <ul className="use-links">
                      {service.applications.map((item) => (
                        <li key={item.id}>
                          <Link href={`${href}#${item.id}`}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={href} className="text-link" aria-label={`${ui.explore}: ${service.name}`}>
                      {ui.explore}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="shell split">
          <div>
            <SectionHead title={home.deliverTitle} text={home.deliverText} />
            <ul className="points">
              {survey.deliverables.table.rows.map((row) => (
                <li key={row[0]}>
                  {row[0]}: <bdi>{row[1]}</bdi>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link href={`${localePath(locale, SERVICE_PATHS.survey)}#deliverables`} className="text-link">
                {home.deliverLink}
              </Link>
            </div>
          </div>
          <TerrainViewer t={content.terrain} />
        </div>
      </section>

      <section className="section section-sheet">
        <div className="shell split">
          <div>
            <SectionHead title={home.processTitle} text={home.processIntro} />
            <Link href={localePath(locale, "/process/")} className="text-link">
              {home.processLink}
            </Link>
          </div>
          <ol className="stage-strip">
            {content.process.stages.map((stage) => (
              <li key={stage.title}>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div>
            <SectionHead title={home.areasTitle} text={home.areasText} />
            <ul className="area-links">
              {content.locations.map((location) => (
                <li key={location.slug}>
                  <Link href={localePath(locale, locationPath(location.slug))}>
                    <strong>{location.name}</strong>
                    <span>{location.cities.join(" · ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              <Link href={localePath(locale, "/locations/")} className="text-link">
                {content.regions.allLink}
              </Link>
            </p>
          </div>
          <div>
            <SectionHead title={ui.faqTitle} />
            <FaqList items={home.faqs} />
          </div>
        </div>
      </section>

      <CtaBand content={content} />
    </>
  );
}
