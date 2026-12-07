import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, DataTable, FaqList, SectionHead } from "@/components/Blocks";
import CopyScope from "@/components/CopyScope";
import { QuoteSection } from "@/components/Quote";
import JsonLd from "@/components/JsonLd";
import ServiceCards from "@/components/ServiceCards";
import ServiceMotif from "@/components/ServiceMotif";
import TerrainViewer from "@/components/demos/TerrainViewer";
import ThermalViewer from "@/components/demos/ThermalViewer";
import { CONTACT, SERVICE_PATHS, SERVICE_PHOTOS, localePath, locationPath } from "@/content/site";
import { faqSchema, serviceSchema } from "@/lib/schema";
import type { Content, ServiceKey } from "@/content/types";

export default function ServiceView({
  content,
  serviceKey,
}: {
  content: Content;
  serviceKey: ServiceKey;
}) {
  const { ui, locale, services } = content;
  const service = services.find((item) => item.key === serviceKey)!;
  const others = services.filter((item) => item.key !== serviceKey);
  const path = SERVICE_PATHS[serviceKey];
  const industries = content.industries.list.filter((item) => service.industries.includes(item.id));

  /* Interactive examples, placed after the capability they illustrate. */
  const demos: Partial<Record<ServiceKey, { after: string; node: ReactNode }>> = {
    topographic: { after: "aerial-uav-topographic-survey", node: <TerrainViewer t={content.terrain} /> },
    uav: { after: "thermal-imaging-surveys", node: <ThermalViewer t={content.thermal} /> },
  };
  const demo = demos[serviceKey];
  const photo = SERVICE_PHOTOS[serviceKey];

  const jumps = [
    { id: "overview", label: ui.overview },
    { id: "capabilities", label: ui.capabilities },
    ...(service.technical ? [{ id: "technical", label: ui.technical }] : []),
    { id: "deliverables", label: ui.jumpDeliverables },
    { id: "workflow", label: ui.jumpWorkflow },
    { id: "scope", label: ui.jumpScope },
    { id: "faq", label: ui.jumpFaq },
    { id: "quote", label: ui.quote },
  ];

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.h1,
          serviceType: service.name,
          description: service.metaDescription,
          offers: service.capabilities.map((item) => item.title),
          path: localePath(locale, path),
        })}
      />
      <JsonLd data={faqSchema(service.faqs)} />

      <section className={`service-hero${photo ? " service-hero-photo" : ""}`}>
        {photo && (
          <>
            <img className="hero-photo" src={photo.src} alt={photo.alt[locale]} width={1200} height={750} fetchPriority="high" />
            <div className="hero-overlay" aria-hidden="true" />
          </>
        )}
        <div className="shell service-hero-grid">
          <div>
            <Breadcrumbs content={content} name={service.name} path={path} />
            <p className="kicker">
              {ui.serviceNo} {service.number} / 06
            </p>
            <h1>{service.h1}</h1>
            <p className="lede">{service.lede}</p>
            <div className="actions">
              <a href="#quote" className="button button-brass">
                {ui.quote}
              </a>
              <a href={`tel:${CONTACT.phones[0].tel}`} className="button button-ghost">
                <span>
                  {ui.call} <bdi dir="ltr">{CONTACT.phones[0].label}</bdi>
                </span>
              </a>
            </div>
          </div>
          {!photo && (
            <div className="service-hero-visual">
              <ServiceMotif service={serviceKey} />
            </div>
          )}
        </div>
      </section>

      <div className="facts">
        <dl className="shell">
          {service.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>
                <bdi>{fact.value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <nav className="jump-bar" aria-label={ui.onThisPage}>
        <div className="shell">
          {jumps.map((jump) => (
            <a key={jump.id} href={`#${jump.id}`}>
              {jump.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="overview" className="section">
        <div className="shell split">
          <div className="prose">
            <h2>{service.overview.title}</h2>
            {service.overview.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="overview-side">
            {service.image && (
              <img
                className="overview-photo"
                src={service.image.src}
                alt={service.image.alt}
                width={1600}
                height={900}
              />
            )}
            <aside className="panel capability-index">
              <h3>{ui.capabilities}</h3>
              <ol>
                {service.capabilities.map((item, i) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span className="mega-no">
                        {service.number}.{i + 1}
                      </span>
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section id="capabilities" className="section section-sheet">
        <div className="shell">
          <SectionHead title={service.capabilitiesTitle} text={service.capabilitiesIntro} />
          <div className="capability-list">
            {service.capabilities.map((item, i) => (
              <div key={item.id} className="capability-wrap">
                <article id={item.id} className="capability">
                  <div className="capability-head">
                    <span className="capability-no">
                      {service.number}.{i + 1}
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                  <div className="capability-body">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <ul className="tags">
                      {item.points.map((point) => (
                        <li key={point}>
                          <bdi>{point}</bdi>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
                {demo && demo.after === item.id && <div className="capability-demo">{demo.node}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.technical && (
        <section id="technical" className="section">
          <div className="shell">
            <SectionHead title={service.technical.title} text={service.technical.intro} />
            <DataTable table={service.technical.table} />
            <ul className="tech-notes">
              {service.technical.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="deliverables" className="section section-dark">
        <div className="shell">
          <SectionHead title={service.deliverables.title} text={service.deliverables.intro} />
          <DataTable table={service.deliverables.table} />
        </div>
      </section>

      <section id="workflow" className="section">
        <div className="shell split split-sticky">
          <SectionHead title={service.workflow.title} text={service.workflow.intro} />
          <ol className="steps">
            {service.workflow.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-sheet">
        <div className="shell">
          <SectionHead title={ui.industriesTitle} />
          <ul className="industry-grid">
            {industries.map((industry) => (
              <li key={industry.id}>
                <Link href={`${localePath(locale, "/industries/")}#${industry.id}`}>
                  <strong>{industry.name}</strong>
                  <span>{industry.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="scope" className="section">
        <div className="shell split">
          <SectionHead title={service.scope.title} text={service.scope.intro} />
          <div className="scope-box">
            <ol>
              {service.scope.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <CopyScope
              text={[service.scope.title, ...service.scope.lines.map((line, i) => `${i + 1}. ${line}`)].join("\n")}
              label={ui.copy}
              done={ui.copied}
            />
          </div>
        </div>
      </section>

      <section id="faq" className="section section-sheet">
        <div className="shell split">
          <SectionHead title={service.faqTitle} />
          <FaqList items={service.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title={service.regionsTitle} text={service.regionsText} />
          <ul className="region-grid">
            {content.regions.list.map((region) => (
              <li key={region.id}>
                <Link
                  href={
                    region.detail
                      ? localePath(locale, locationPath(region.detail))
                      : `${localePath(locale, "/locations/")}#${region.id}`
                  }
                >
                  <strong>{region.name}</strong>
                  <span>{region.cities.join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark section-families">
        <div className="shell">
          <SectionHead title={ui.otherServices} />
          <ServiceCards content={content} services={others} compact />
        </div>
      </section>

      <QuoteSection
        content={content}
        service={serviceKey}
        title={service.needs.title}
        text={service.needs.intro}
        checklist={service.needs.items}
      />
    </>
  );
}
