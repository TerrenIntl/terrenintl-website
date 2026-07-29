"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const engineeringDropdown = [
  {
    title: "نظرة عامة على الهندسة",
    href: "/ar/engineering/",
  },
  {
    title: "خدمات الهندسة والمسح",
    href: "/ar/engineering/#survey",
  },
  {
    title: "المسح الطبوغرافي",
    href: "/ar/engineering/topographic-survey/",
  },
  {
    title: "دعم البيانات الجوية والمناخية",
    href: "/ar/engineering/meteorological-climate-data-support/",
  },
  {
    title: "دراسات الهيدرولوجيا ومخاطر الفيضانات",
    href: "/ar/engineering/hydrological-flood-risk-studies/",
  },
  {
    title: "التصوير الحراري بالطائرات المسيّرة",
    href: "/ar/engineering/drone-ir-thermography/",
  },
  {
    title: "تثبيت المنحدرات",
    href: "/ar/engineering/slope-stabilization/",
  },
];

export default function SiteHeaderAr() {
  const pathname = usePathname();
  const englishHref = (pathname || "/ar").replace(/^\/ar/, "") || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [engineeringOpen, setEngineeringOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
    setEngineeringOpen(false);
  }

  return (
    <header className="site-header lang-ar" dir="rtl">
      <div className="container-shell relative flex items-center justify-between py-4">
        <Link
          href="/ar/"
          aria-label="الذهاب إلى الصفحة الرئيسية"
          className="logo-chip header-logo-chip terren-header-logo-badge-final"
          onClick={closeMenu}
        >
          <span className="terren-header-logo-crop-final">
            <img
              src="/images/terren-logo.png"
              alt="شعار تيرين"
              className="terren-header-logo-img-final"
            />
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/72 md:flex">
          <Link href="/ar/" className="nav-link hover:text-[#d7a84f]">
            الرئيسية
          </Link>

          <Link
            href="/ar/interiors/"
            className="nav-link hover:text-[#d7a84f]"
          >
            التصميم الداخلي
          </Link>

          <div className="group relative">
            <Link
              href="/ar/engineering/"
              className="nav-link inline-flex items-center gap-1 hover:text-[#d7a84f]"
            >
              الهندسة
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

          <Link href="/ar/#contact" className="nav-link hover:text-[#d7a84f]">
            تواصل معنا
          </Link>
        </nav>

        {/* DESKTOP INQUIRY + LANGUAGE SWITCH */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={englishHref}
            className="text-sm font-black text-white/60 transition hover:text-[#d7a84f]"
          >
            English
          </Link>
          <Link href="/ar/#contact" className="cta-btn cta-gold">
            استفسار
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex items-center justify-center rounded-full border border-[#d7a84f]/35 bg-black px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#d7a84f] md:hidden"
          aria-label="فتح القائمة"
        >
          {menuOpen ? "إغلاق" : "القائمة"}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {menuOpen && (
        <div className="border-t border-[#d7a84f]/20 bg-black/96 px-5 py-5 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="mx-auto max-w-xl space-y-2">
            <Link
              href="/ar/"
              onClick={closeMenu}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/78"
            >
              الرئيسية
            </Link>

            <Link
              href="/ar/interiors/"
              onClick={closeMenu}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/78"
            >
              التصميم الداخلي
            </Link>

            <div className="overflow-hidden rounded-2xl border border-[#d7a84f]/25 bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setEngineeringOpen((value) => !value)}
                className="flex w-full items-center justify-between px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/82"
              >
                الهندسة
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
              href="/ar/#contact"
              onClick={closeMenu}
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black uppercase tracking-[0.14em] text-white/78"
            >
              تواصل معنا
            </Link>

            <Link
              href={englishHref}
              onClick={closeMenu}
              className="block rounded-2xl border border-[#d7a84f]/30 bg-white/[0.04] px-5 py-4 text-center text-sm font-black uppercase tracking-[0.14em] text-[#d7a84f]"
            >
              English
            </Link>

            <Link
              href="/ar/#contact"
              onClick={closeMenu}
              className="block rounded-2xl bg-[#d7a84f] px-5 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-black"
            >
              استفسار
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
