import Link from "next/link";
import { Breadcrumbs } from "@/components/Blocks";
import { QuoteSection } from "@/components/Quote";
import { SERVICE_PATHS, localePath } from "@/content/site";
import type { Content } from "@/content/types";

export default function IndustriesView({ content }: { content: Content }) {
  const { industries: page, services, locale, ui } = content;
  const byKey = Object.fromEntries(services.map((service) => [service.key, service]));

  return (
    <>
      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs content={content} name={ui.industries} path="/industries/" />
          <h1>{page.h1}</h1>
          <p className="lede">{page.lede}</p>
          <ul className="hero-links">
            {page.list.map((industry) => (
              <li key={industry.id}>
                <a href={`#${industry.id}`}>{industry.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell industry-list">
          {page.list.map((industry, i) => (
            <article key={industry.id} id={industry.id}>
              <div>
                <span className="capability-no">{String(i + 1).padStart(2, "0")}</span>
                <h2>{industry.name}</h2>
                <p>{industry.text}</p>
              </div>
              <div>
                <h3>{page.workLabel}</h3>
                <ul className="checklist">
                  {industry.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>{page.servicesLabel}</h3>
                <ul className="service-links">
                  {industry.services.map((key) => (
                    <li key={key}>
                      <Link href={localePath(locale, SERVICE_PATHS[key])}>
                        <span className="mega-no">{byKey[key].number}</span>
                        {byKey[key].name}
                      </Link>
                    </li>
                  ))}
                </ul>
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
