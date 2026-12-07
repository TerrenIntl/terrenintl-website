import Link from "next/link";
import { FaqList } from "@/components/Blocks";
import JsonLd from "@/components/JsonLd";
import { ContactList, QuoteCard } from "@/components/Quote";
import ServiceCards from "@/components/ServiceCards";
import { HERO_PHOTO, localePath, locationPath } from "@/content/site";
import type { Content } from "@/content/types";
import { faqSchema } from "@/lib/schema";

function Head({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id?: string }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function HomeView({ content }: { content: Content }) {
  const { home, locale } = content;
  const [before, gold, after] = home.h1;

  return (
    <>
      <JsonLd data={faqSchema(home.faqs)} />

      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-photo"
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt[locale]}
          width={HERO_PHOTO.width}
          height={HERO_PHOTO.height}
          fetchPriority="high"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="contours" aria-hidden="true" />
        <div className="shell hero-inner">
          <span className="eyebrow">{home.eyebrow}</span>
          <h1 id="hero-title">
            {before}
            <em>{gold}</em>
            {after}
          </h1>
          <p className="hero-lead">{home.lede}</p>
          <div className="actions">
            <a href="#contact" className="button button-brass">
              {home.primary}
              <span aria-hidden="true" className="arrow" />
            </a>
            <a href="#services" className="button button-ghost">
              {home.secondary}
            </a>
          </div>
          <ul className="domains">
            {home.domains.map((domain) => (
              <li key={domain.title}>
                <strong>{domain.title}</strong>
                <span>
                  <bdi>{domain.text}</bdi>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="strip" aria-label={home.servicesEyebrow}>
        <ul className="shell">
          {home.stats.map((stat) => (
            <li key={stat.label}>
              <b>
                <bdi>{stat.value}</bdi>
              </b>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="section" aria-labelledby="services-title">
        <div className="shell">
          <Head id="services-title" eyebrow={home.servicesEyebrow} title={home.servicesTitle} text={home.servicesIntro} />
          <ServiceCards content={content} />
        </div>
      </section>

      <section id="process" className="section section-dark" aria-labelledby="process-title">
        <div className="grid-bg" aria-hidden="true" />
        <div className="shell process-shell">
          <Head id="process-title" eyebrow={home.processEyebrow} title={home.processTitle} text={home.processIntro} />
          <ol className="home-steps">
            {home.process.map((step, i) => (
              <li key={step.title}>
                <span className="marker">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>
                      <bdi>{point}</bdi>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <Link href={localePath(locale, "/process/")} className="text-link text-link-light">
            {home.processLink}
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div className="section-head">
            <h2>{home.faqTitle}</h2>
          </div>
          <FaqList items={home.faqs} />
        </div>
      </section>
      <section id="areas" className="section section-sheet" aria-labelledby="areas-title">
        <div className="shell">
          <Head id="areas-title" eyebrow={home.areasEyebrow} title={home.areasTitle} text={home.areasText} />
          <div className="areas">
            <article className="area area-primary">
              <div className="contours" aria-hidden="true" />
              <h3>
                <Link href={localePath(locale, "/locations/")}>{home.allRegionsTitle}</Link>
              </h3>
              <p>{home.allRegionsText}</p>
              <ul>
                {content.regions.list.map((region) => (
                  <li key={region.id}>
                    <Link
                      href={
                        region.detail
                          ? localePath(locale, locationPath(region.detail))
                          : `${localePath(locale, "/locations/")}#${region.id}`
                      }
                    >
                      {region.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
            {home.areaTiles.map((tile) => (
              <article key={tile.slug} className="area">
                <h3>
                  <Link href={localePath(locale, locationPath(tile.slug))}>{tile.title}</Link>
                </h3>
                <p>{tile.text}</p>
              </article>
            ))}
          </div>
          <div className="areas-note">
            <p>{home.areasNote}</p>
            <a href="#contact" className="button button-ink">
              {home.areasNoteCta}
              <span aria-hidden="true" className="arrow" />
            </a>
          </div>
        </div>
      </section>


      <section id="contact" className="section quote-section" aria-labelledby="contact-title">
        <div className="shell contact">
          <div>
            <Head id="contact-title" eyebrow={home.contactEyebrow} title={home.contactTitle} text={home.contactText} />
            <ContactList content={content} />
          </div>
          <QuoteCard content={content} />
        </div>
      </section>
    </>
  );
}
