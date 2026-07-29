export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-12 text-white">
      <div className="container-shell flex flex-col items-center justify-between gap-7 md:flex-row">
        <div className="logo-chip header-logo-chip terren-footer-logo-badge-final">
          <span className="terren-footer-logo-crop-final">
            <img
              src="/images/terren-logo.png"
              alt="Terren logo"
              className="terren-footer-logo-img-final"
            />
          </span>
        </div>

        <div className="text-center md:text-right">
          <p className="text-sm text-white/45">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="mt-2 text-xs font-black uppercase tracking-[0.22em] text-[#d7a84f]/75">
            Design • Build • Supply
          </p>
        </div>
      </div>
    </footer>
  );
}