import { Breadcrumbs, CtaBand, SectionHead } from "@/components/Blocks";
import ServiceCards from "@/components/ServiceCards";
import { CONTACT } from "@/content/site";
import type { Content } from "@/content/types";

export default function AboutView({ content }: { content: Content }) {
  const { about: page, ui } = content;

  return (
    <>
      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs content={content} name={ui.about} path="/about/" />
          <h1>{page.h1}</h1>
          <p className="lede">{page.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="shell about-sections">
          {page.sections.map((section) => (
            <div key={section.title} className="prose">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section section-sheet">
        <div className="shell">
          <SectionHead title={page.principlesTitle} />
          <ul className="card-grid">
            {page.principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark section-families">
        <div className="shell">
          <SectionHead title={page.disciplinesTitle} />
          <ServiceCards content={content} compact />
        </div>
      </section>

      <section className="section">
        <div className="shell about-affiliation">
          <div>
            <h2>{page.affiliationTitle}</h2>
            <p>{page.affiliationText}</p>
          </div>
          <a href={CONTACT.mhzUrl} target="_blank" rel="noopener noreferrer">
            <img src="/images/mhz-logo-footer.png" alt={content.footer.mhzAlt} width={1028} height={481} loading="lazy" />
          </a>
        </div>
      </section>

      <CtaBand content={content} />
    </>
  );
}
