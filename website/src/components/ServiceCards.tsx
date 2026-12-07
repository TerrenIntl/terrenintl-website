import Link from "next/link";
import ServiceIcon from "@/components/ServiceIcon";
import ServiceMotif from "@/components/ServiceMotif";
import { SERVICE_PATHS, SERVICE_PHOTOS, localePath } from "@/content/site";
import type { Content, Service } from "@/content/types";

/**
 * Service cards: a photograph (or line drawing where there is no photo),
 * the service name with its icon, a short explanation and its capabilities.
 */
export default function ServiceCards({
  content,
  services = content.services,
  compact = false,
}: {
  content: Content;
  services?: Service[];
  compact?: boolean;
}) {
  const { locale, ui } = content;

  return (
    <ul className={`svc-grid${compact ? " svc-grid-compact" : ""}`}>
      {services.map((service) => {
        const href = localePath(locale, SERVICE_PATHS[service.key]);
        const photo = SERVICE_PHOTOS[service.key];
        return (
          <li key={service.key} className="svc" id={compact ? undefined : `svc-${service.key}`}>
            <Link href={href} className="svc-media" tabIndex={-1} aria-hidden="true">
              {photo ? (
                <img src={photo.src} alt="" width={1200} height={750} loading="lazy" decoding="async" />
              ) : (
                <ServiceMotif service={service.key} />
              )}
            </Link>
            <div className="svc-body">
              <h3>
                <span className="svc-ico">
                  <ServiceIcon service={service.key} />
                </span>
                <Link href={href}>{service.name}</Link>
              </h3>
              <p>{service.summary}</p>
              {!compact && (
                <ul className="svc-list">
                  {service.capabilities.map((item) => (
                    <li key={item.id}>
                      <Link href={`${href}#${item.id}`}>{item.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link href={href} className="svc-cta" aria-label={`${ui.explore}: ${service.name}`}>
                {ui.explore}
                <span aria-hidden="true" className="arrow" />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
