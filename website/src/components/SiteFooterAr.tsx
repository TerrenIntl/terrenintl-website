export default function SiteFooterAr() {
  return (
    <footer className="lang-ar border-t border-white/10 bg-black py-12 text-white" dir="rtl">
      <div className="container-shell flex flex-col items-center justify-between gap-7 md:flex-row">
        <div className="logo-chip header-logo-chip terren-footer-logo-badge-final">
          <span className="terren-footer-logo-crop-final">
            <img
              src="/images/terren-logo.png"
              alt="شعار تيرين"
              className="terren-footer-logo-img-final"
            />
          </span>
        </div>

        <div className="text-center md:text-right">
          <p className="text-sm text-white/45">
            جميع الحقوق محفوظة © {new Date().getFullYear()}
          </p>
          <p className="mt-2 text-xs font-black uppercase tracking-[0.22em] text-[#d7a84f]/75">
            تصميم • تنفيذ • توريد
          </p>
        </div>
      </div>
    </footer>
  );
}
