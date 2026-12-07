"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ServiceIcon from "@/components/ServiceIcon";
import { CONTACT, SERVICE_PATHS, localePath } from "@/content/site";
import type { Content, ServiceKey } from "@/content/types";

type MenuService = { key: ServiceKey; number: string; name: string; navText: string };

type Props = {
  locale: Content["locale"];
  ui: Content["ui"];
  services: MenuService[];
};

export default function SiteHeader({ locale, ui, services }: Props) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const englishPath = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const otherLocale = locale === "en" ? "ar" : "en";
  const switchHref = localePath(otherLocale, englishPath);

  const servicesWithHref = services.map((service) => ({
    ...service,
    href: localePath(locale, SERVICE_PATHS[service.key]),
  }));

  const pages = [
    { href: localePath(locale, "/industries/"), label: ui.industries },
    { href: localePath(locale, "/locations/"), label: ui.locations },
    { href: localePath(locale, "/process/"), label: ui.process },
    { href: localePath(locale, "/about/"), label: ui.about },
  ];

  const isCurrent = (href: string) =>
    href.replace(/\/$/, "") === pathname.replace(/\/$/, "") ? "page" : undefined;
  const inServices = servicesWithHref.some((service) => isCurrent(service.href));

  const closeAll = () => {
    setOpen(false);
    setMenuOpen(false);
    // Hover and focus also open the menu, so focus is released after a choice.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="shell header-row">
        <Link href={localePath(locale, "/")} className="logo" aria-label={ui.homeAria} onClick={closeAll}>
          {locale === "ar" ? (
            <img src="/images/terren-logo-ar-header.webp" alt={ui.logoAlt} width={240} height={80} className="logo-ar" />
          ) : (
            <img src="/images/terren-logo-header.webp" alt={ui.logoAlt} width={372} height={64} />
          )}
        </Link>

        <nav className="nav-desktop" aria-label={ui.mainNav}>
          <Link href={localePath(locale, "/")} aria-current={isCurrent(localePath(locale, "/"))}>
            {ui.home}
          </Link>

          <div className="nav-menu" ref={menuRef} data-open={menuOpen}>
            <button
              type="button"
              className="nav-menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="services-menu"
              data-current={inServices || undefined}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {ui.services}
              <span aria-hidden="true" className="caret" />
            </button>
            <div id="services-menu" className="drop-menu">
              <ul>
                {servicesWithHref.map((service) => (
                  <li key={service.key}>
                    <Link href={service.href} onClick={closeAll} aria-current={isCurrent(service.href)}>
                      <ServiceIcon service={service.key} className="dico" />
                      <span>
                        <strong>{service.name}</strong>
                        <small>{service.navText}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {pages.map((page) => (
            <Link key={page.href} href={page.href} aria-current={isCurrent(page.href)}>
              {page.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {/* A full page load is needed here: each language has its own <html> element. */}
          <a href={switchHref} className="lang-switch" lang={otherLocale} aria-label={ui.switchLanguage}>
            {ui.switchLanguageShort}
          </a>
          <a href={`tel:${CONTACT.phones[0].tel}`} className="header-phone" dir="ltr">
            {CONTACT.phones[0].label}
          </a>
          <Link href={localePath(locale, "/contact/")} className="button button-brass header-quote">
            {ui.quote}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? ui.close : ui.menu}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="nav-mobile" aria-label={ui.mainNav}>
          <div className="shell">
            <Link href={localePath(locale, "/")} onClick={closeAll} aria-current={isCurrent(localePath(locale, "/"))}>
              {ui.home}
            </Link>
            <p className="nav-mobile-label">{ui.services}</p>
            <ul className="nav-mobile-services">
              {servicesWithHref.map((service) => (
                <li key={service.key}>
                  <Link href={service.href} onClick={closeAll} aria-current={isCurrent(service.href)}>
                    <ServiceIcon service={service.key} className="dico" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            {pages.map((page) => (
              <Link key={page.href} href={page.href} onClick={closeAll} aria-current={isCurrent(page.href)}>
                {page.label}
              </Link>
            ))}
            <Link href={localePath(locale, "/contact/")} onClick={closeAll} aria-current={isCurrent(localePath(locale, "/contact/"))}>
              {ui.contact}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
