import Link from "next/link";
import { Breadcrumbs, DataTable, FaqList, SectionHead } from "@/components/Blocks";
import CopyScope from "@/components/CopyScope";
import { QuoteSection } from "@/components/Quote";
import JsonLd from "@/components/JsonLd";
import SlopeSection from "@/components/demos/SlopeSection";
import TerrainViewer from "@/components/demos/TerrainViewer";
import ThermalViewer from "@/components/demos/ThermalViewer";
import { CONTACT, SERVICE_PATHS, localePath } from "@/content/site";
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

  const demo = {
    survey: <TerrainViewer t={content.terrain} />,
    thermography: <ThermalViewer t={content.thermal} />,
    slope: <SlopeSection t={content.slope} />,
  }[serviceKey];

  const jumps = [
    { id: "overview", label: ui.overview },
    { id: "applications", label: ui.applications },
    { id: "deliverables", label: ui.jumpDeliverables },
    { id: "method", label: ui.jumpMethod },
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
          uses: service.applications.map((item) => item.title),
          path: localePath(locale, SERVICE_PATHS[serviceKey]),
        })}
      />
      <JsonLd data={faqSchema(service.faqs)} />

      <section className="page-hero">
        <img src={service.image} alt={service.imageAlt} width={1600} height={900} fetchPriority="high" />
        <div className="shell page-hero-copy">
          <Breadcrumbs content={content} name={service.name} path={SERVICE_PATHS[serviceKey]} />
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
      </section>

      <div className="facts">
        <dl className="shell">
          {service.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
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
          <aside className="panel">
            <h3>{ui.applications}</h3>
            <ul className="tags">
              {service.applications.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.title}</a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section id="applications" className="section">
        <div className="shell">
          <SectionHead title={service.usesTitle} />
          <ul className="card-grid card-grid-three">
            {service.applications.map((item) => (
              <li key={item.id} id={item.id}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="deliverables" className="section section-sheet">
        <div className="shell">
          <SectionHead title={service.deliverables.title} />
          <DataTable table={service.deliverables.table} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title={service.scenarios.title} />
          <ul className="card-grid">
            {service.scenarios.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="demo" className="section section-dark">
        <div className="shell">
          <SectionHead title={service.demo.title} text={service.demo.text} />
          <div className={`demo-frame demo-${serviceKey}`}>{demo}</div>
        </div>
      </section>

      <section id="method" className="section">
        <div className="shell split split-sticky">
          <SectionHead title={service.method.title} />
          <ol className="steps">
            {service.method.steps.map((step) => (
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
          <SectionHead title={service.explainer.title} text={service.explainer.intro} />
          <DataTable table={service.explainer.table} />
        </div>
      </section>

      <section id="scope" className="section section-sheet">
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

      <section id="faq" className="section">
        <div className="shell split">
          <SectionHead title={service.faqTitle} />
          <FaqList items={service.faqs} />
        </div>
      </section>

      <section className="section section-sheet">
        <div className="shell">
          <SectionHead title={service.regionsTitle} text={service.regionsText} />
          <ul className="region-grid">
            {content.regions.list.map((region) => (
              <li key={region.id}>
                <Link href={`${localePath(locale, "/locations/")}#${region.id}`}>
                  <strong>{region.name}</strong>
                  <span>{region.cities.join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-related">
        <div className="shell">
          <SectionHead title={ui.otherServices} />
          <div className="related">
            {others.map((other) => (
              <Link key={other.key} href={localePath(locale, SERVICE_PATHS[other.key])}>
                <img src={other.image} alt="" width={1600} height={900} loading="lazy" />
                <span>
                  <strong>{other.name}</strong>
                  <small>{other.summary}</small>
                </span>
              </Link>
            ))}
          </div>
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
