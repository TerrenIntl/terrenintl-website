import Link from "next/link";
import { CONTACT, SERVICE_PATHS, localePath, locationPath } from "@/content/site";
import type { Content } from "@/content/types";

export default function SiteFooter({ content }: { content: Content }) {
  const { locale, footer, ui, services } = content;

  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">
            {locale === "ar" ? (
              <img
                src="/images/terren-logo-ar-on-dark.webp"
                alt={ui.logoAlt}
                width={240}
                height={80}
                loading="lazy"
                className="logo-ar"
              />
            ) : (
              <img src="/images/terren-logo-on-dark.webp" alt={ui.logoAlt} width={417} height={72} loading="lazy" />
            )}
          </span>
          <p className="footer-tagline">{footer.tagline}</p>
          <p>{footer.summary}</p>
        </div>

        <div>
          <h2>{footer.servicesTitle}</h2>
          <ul>
            {services.map((service) => (
              <li key={service.key}>
                <Link href={localePath(locale, SERVICE_PATHS[service.key])}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>{ui.areas}</h2>
          <ul>
            {content.locations.map((location) => (
              <li key={location.slug}>
                <Link href={localePath(locale, locationPath(location.slug))}>{location.name}</Link>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/locations/")}>{content.regions.allLink}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>{footer.companyTitle}</h2>
          <ul>
            <li>
              <Link href={localePath(locale, "/industries/")}>{ui.industries}</Link>
            </li>
            <li>
              <Link href={localePath(locale, "/process/")}>{ui.process}</Link>
            </li>
            <li>
              <Link href={localePath(locale, "/about/")}>{ui.about}</Link>
            </li>
            <li>
              <Link href={localePath(locale, "/contact/")}>{ui.contact}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>{footer.contactTitle}</h2>
          <ul>
            <li>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            {CONTACT.phones.map((phone) => (
              <li key={phone.tel}>
                <a href={`tel:${phone.tel}`} dir="ltr">
                  {phone.label}
                </a>
              </li>
            ))}
            <li>{footer.location}</li>
          </ul>
        </div>
      </div>

      <div className="shell footer-base">
        <a className="affiliation" href={CONTACT.mhzUrl} target="_blank" rel="noopener noreferrer">
          <span>{footer.partOf}</span>
          <img src="/images/mhz-logo-footer.png" alt={footer.mhzAlt} width={1028} height={481} />
        </a>
        <p>
          © {new Date().getFullYear()} {content.brand}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
