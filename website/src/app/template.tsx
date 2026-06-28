import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="route-luxury-transition">
      <div className="luxury-loader">
        <div className="luxury-loader-panel luxury-loader-left" />
        <div className="luxury-loader-panel luxury-loader-right" />

        <div className="luxury-loader-logo">
          <div className="logo-chip header-logo-chip">
            <span className="logo-crop logo-crop-footer">
              <img src="/images/terren-logo.png" alt="Terren logo" />
            </span>
          </div>
          <div className="luxury-loader-line" />
        </div>
      </div>

      <div className="route-content">{children}</div>
    </div>
  );
}