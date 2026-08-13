export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-12 text-white">
      <div className="container-shell flex flex-col items-center gap-7 md:flex-row md:justify-between">
        <div className="logo-chip header-logo-chip terren-footer-logo-badge-final">
          <span className="terren-footer-logo-crop-final">
            <img
              src="/images/terren-logo.png"
              alt="Terren logo"
              className="terren-footer-logo-img-final"
            />
          </span>
        </div>

        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d7a84f]/75">
          Design • Build • Supply
        </p>
      </div>

      <div className="mhz-affiliation-reveal container-shell mt-8 flex flex-col items-center gap-5 border-t border-white/10 pt-7">
        <a
          href="https://www.mhzksa.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#f4ead7]/45 transition-colors duration-300 group-hover:text-[#f4ead7]/70 md:text-[11px]">
            Part of MHZ Construction Company
          </span>
          <img
            src="/images/mhz-logo-footer.png"
            alt="MHZ Construction Company"
            className="mhz-footer-logo opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          />
        </a>

        <p className="text-sm text-white/45">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}