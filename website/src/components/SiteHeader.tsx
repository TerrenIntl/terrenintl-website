import Link from "next/link";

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
  return (
    <header className="site-header">
      <div className="container-shell flex items-center justify-between py-4">
        <Link
          href="/"
          aria-label="Go to homepage"
          className="logo-chip header-logo-chip"
        >
          <span className="logo-crop logo-crop-header">
            <img src="/images/terren-logo.png" alt="Terren logo" />
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/72 md:flex">
          <Link href="/" className="nav-link hover:text-[#d7a84f]">
            Home
          </Link>

          <Link href="/interiors/" className="nav-link hover:text-[#d7a84f]">
            Interiors
          </Link>

          {/* Engineering Dropdown */}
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

        <Link href="/#contact" className="cta-btn cta-gold">
          Inquiry
        </Link>
      </div>
    </header>
  );
}