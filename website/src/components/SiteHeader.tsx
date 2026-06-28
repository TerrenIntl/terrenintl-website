import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/" aria-label="Go to homepage" className="logo-chip header-logo-chip">
          <span className="logo-crop logo-crop-header">
            <img src="/images/terren-logo.png" alt="Terren logo" />
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/72 md:flex">
          <Link href="/" className="nav-link hover:text-[#d7a84f]">
            Home
          </Link>
          <Link href="/interiors" className="nav-link hover:text-[#d7a84f]">
            Interiors
          </Link>
          <Link href="/engineering" className="nav-link hover:text-[#d7a84f]">
            Engineering
          </Link>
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