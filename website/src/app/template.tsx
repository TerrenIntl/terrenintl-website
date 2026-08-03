import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="route-luxury-transition">
      <div className="luxury-loader">
        <div className="luxury-loader-panel luxury-loader-left" />
        <div className="luxury-loader-panel luxury-loader-right" />
        <div className="luxury-loader-glow" />
        <div className="luxury-loader-spark" />

        <div className="luxury-loader-logo">
          <div className="logo-chip terren-logo-badge-final">
            <span className="terren-logo-crop-final">
              <img
                src="/images/terren-logo.png"
                alt="Terren logo"
                className="terren-logo-img-final"
              />
            </span>
          </div>
          <div className="luxury-loader-line" />
        </div>
      </div>

      <div className="route-content">{children}</div>
    </div>
  );
}