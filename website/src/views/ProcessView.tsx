import Link from "next/link";
import { Breadcrumbs, CtaBand, SectionHead } from "@/components/Blocks";
import { SERVICE_PATHS, localePath } from "@/content/site";
import type { Content } from "@/content/types";

export default function ProcessView({ content }: { content: Content }) {
  const { process: page, services, locale, ui } = content;

  return (
    <>
      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs content={content} name={ui.process} path="/process/" />
          <h1>{page.title}</h1>
          <p className="lede">{page.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <ol className="stages">
            {page.stages.map((stage) => (
              <li key={stage.title}>
                <div>
                  <h2>{stage.title}</h2>
                  <p>{stage.text}</p>
                </div>
                <dl>
                  <div>
                    <dt>{page.youLabel}</dt>
                    <dd>{stage.you}</dd>
                  </div>
                  <div>
                    <dt>{page.weLabel}</dt>
                    <dd>{stage.we}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-sheet">
        <div className="shell">
          <SectionHead title={page.checklistTitle} text={page.checklistIntro} />
          <div className="checklist-columns">
            {services.map((service) => (
              <div key={service.key}>
                <h3>
                  <Link href={localePath(locale, SERVICE_PATHS[service.key])}>{service.name}</Link>
                </h3>
                <ul className="checklist">
                  {service.needs.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="shell">
          <SectionHead title={page.safetyTitle} />
          <ul className="card-grid card-grid-three">
            {page.safety.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand content={content} />
    </>
  );
}
