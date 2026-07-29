"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const engineeringDropdown = [
  {
    title: "Engineering Overview",
    href: "/engineering/",
  },
  {
    title: "Engineering & Survey Services",
    href: "/engineering/#survey",
  },
  {
    title: "Topographic Survey",
    href: "/engineering/topographic-survey/",
  },
  {
    title: "Meteorological & Climate Data Support",
    href: "/engineering/meteorological-climate-data-support/",
  },
  {
    title: "Hydrological & Flood Risk Studies",
    href: "/engineering/hydrological-flood-risk-studies/",
  },
  {
    title: "Drone IR Thermography",
    href: "/engineering/drone-ir-thermography/",
  },
  {
    title: "Slope Stabilization",
    href: "/engineering/slope-stabilization/",
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const arabicHref = `/ar${pathname === "/" ? "" : pathname}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [engineeringOpen, setEngineeringOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
    setEngineeringOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container-shell relative flex items-center justify-between py-4">
        <Link
          href="/"
          aria-label="Go to homepage"
          className="logo-chip header-logo-chip terren-header-logo-badge-final"
          onClick={closeMenu}
        >
          <span className="terren-header-logo-crop-final">
            <img
              src="/images/terren-logo.png"
              alt="Terren logo"
              className="terren-header-logo-img-final"
            />
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/72 md:flex">
          <Link href="/" className="nav-link hover:text-[#d7a84f]">
            Home
          </Link>

          <Link href="/interiors/" className="nav-link hover:text-[#d7a84f]">
            Interiors
          </Link>

          <div className="group relative">
            <Link
              href="/engineering/"
              className="nav-link inline-flex items-center gap-1 hover:text-[#d7a84f]"
            >
              Engineering
              <span className="text-[10px] text-[#d7a84f] transition duration-300 group-hover:rotate-180">
                ▼
              </span>
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 mt-5 w-[340px] -translate-x-1/2 translate-y-3 rounded-[1.6rem] border border-[#d7a84f]/25 bg-black/92 p-3 opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#d7a84f]/25 bg-black" />

              <div className="relative space-y-1">
                {engineeringDropdown.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="block rounded-2xl px-4 py-3 text-sm font-bold leading-5 text-white/70 transition hover:bg-[#d7a84f] hover:text-black"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/#contact" className="nav-link hover:text-[#d7a84f]">
            Contact
          </Link>
        </nav>

        {/* DESKTOP INQUIRY + LANGUAGE SWITCH */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={arabicHref}
            className="text-sm font-black text-white/60 transition hover:text-[#d7a84f]"
          >
            عربي
          </Link>
          <Link href="/#contact" className="cta-btn cta-gold">
            Inquiry
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex items-center justify-center rounded-full border border-[#d7a84f]/35 bg-black px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#d7a84f] md:hidden"
          aria-label="Open mobile menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {menuOpen && (
        <div className="border-t border-[#d7a84f]/20 bg-black/96 px-5 py-5 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="mx-auto max-w-xl space-y-2">
            <Link
              href="/"
              onClick={closeMenu}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/78"
            >
              Home
            </Link>

            <Link
              href="/interiors/"
              onClick={closeMenu}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/78"
            >
              Interiors
            </Link>

            <div className="overflow-hidden rounded-2xl border border-[#d7a84f]/25 bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setEngineeringOpen((value) => !value)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-black uppercase tracking-[0.14em] text-white/82"
              >
                Engineering
                <span
                  className={`text-[#d7a84f] transition duration-300 ${
                    engineeringOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {engineeringOpen && (
                <div className="border-t border-[#d7a84f]/15 bg-black/50 p-2">
                  {engineeringDropdown.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={closeMenu}
                      className="block rounded-xl px-4 py-3 text-sm font-semibold leading-5 text-white/68 transition hover:bg-[#d7a84f] hover:text-black"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#contact"
              onClick={closeMenu}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/78"
            >
              Contact
            </Link>

            <Link
              href={arabicHref}
              onClick={closeMenu}
              className="block rounded-2xl border border-[#d7a84f]/30 bg-white/[0.04] px-5 py-4 text-center text-sm font-black uppercase tracking-[0.14em] text-[#d7a84f]"
            >
              عربي (Arabic)
            </Link>

            <Link
              href="/#contact"
              onClick={closeMenu}
              className="block rounded-2xl bg-[#d7a84f] px-5 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-black"
            >
              Inquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}