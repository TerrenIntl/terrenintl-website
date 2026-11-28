"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CONTACT, SERVICE_PATHS, localePath } from "@/content/site";
import type { Content } from "@/content/types";

type Props = {
  locale: Content["locale"];
  ui: Content["ui"];
  services: { key: Content["services"][number]["key"]; short: string; name: string }[];
};

export default function SiteHeader({ locale, ui, services }: Props) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  const englishPath = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const otherLocale = locale === "en" ? "ar" : "en";
  const switchHref = localePath(otherLocale, englishPath);

  const links = [
    ...services.map((service) => ({
      href: localePath(locale, SERVICE_PATHS[service.key]),
      short: service.short,
      full: service.name,
    })),
    { href: localePath(locale, "/process/"), short: ui.process, full: ui.process },
    { href: localePath(locale, "/contact/"), short: ui.contact, full: ui.contact },
  ];

  const isCurrent = (href: string) =>
    href.replace(/\/$/, "") === pathname.replace(/\/$/, "") ? "page" : undefined;

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="shell header-row">
        <Link href={localePath(locale, "/")} className="logo" aria-label={ui.homeAria} onClick={close}>
          <img src="/images/terren-logo-small.webp" alt={ui.logoAlt} width={480} height={82} />
        </Link>

        <nav className="nav-desktop" aria-label={ui.mainNav}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isCurrent(link.href)}>
              {link.short}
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
            <Link href={localePath(locale, "/")} onClick={close} aria-current={isCurrent(localePath(locale, "/"))}>
              {ui.home}
            </Link>
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={close} aria-current={isCurrent(link.href)}>
                {link.full}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
