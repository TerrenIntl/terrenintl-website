import type { JSX } from "react";
import type { ServiceKey } from "@/content/types";

/** Small line icon for each service family, used in menus and cards. */
const paths: Record<ServiceKey, JSX.Element> = {
  topographic: (
    <>
      <path d="M4 22c4-6 8-1 12-6s8-4 12-2" />
      <path d="M4 27c5-4 9 0 13-3s7-3 11-1" />
      <path d="M8 15c3-5 6-3 9-7s6-3 8-2" />
      <circle cx="17" cy="8" r="1.6" fill="currentColor" />
    </>
  ),
  uav: (
    <>
      <rect x="12" y="12" width="8" height="6" rx="1.5" />
      <path d="M12 14H7M20 14h5M7 14V10M25 14V10" />
      <path d="M3 10h8M21 10h8" />
      <path d="M14 18l-1.5 4M18 18l1.5 4" />
      <circle cx="16" cy="20.5" r="1.2" />
    </>
  ),
  scanning: (
    <>
      <rect x="12" y="6" width="8" height="10" rx="2" />
      <circle cx="16" cy="11" r="2" />
      <path d="M16 16v4M10 28l6-8 6 8M16 20v8" />
      <path d="M23 7c2 1 3 3 3 5M25 4c3 2 4 5 4 8" opacity=".7" />
    </>
  ),
  gpr: (
    <>
      <path d="M3 12h26" />
      <path d="M8 16c2 3 6 5 8 5s6-2 8-5" opacity=".9" />
      <path d="M5 18c3 5 8 8 11 8s8-3 11-8" opacity=".55" />
      <circle cx="16" cy="21" r="1.4" fill="currentColor" />
      <rect x="11" y="6" width="10" height="6" rx="1" />
    </>
  ),
  hydrographic: (
    <>
      <path d="M9 10h14l-2 4H11z" />
      <path d="M16 6v4" />
      <path d="M3 16c2.5 0 2.5-1.5 5-1.5S10.5 16 13 16s2.5-1.5 5-1.5S20.5 16 23 16s2.5-1.5 5-1.5" />
      <path d="M16 17l-6 10M16 17l6 10M16 17v10" opacity=".6" />
      <path d="M5 28h22" />
    </>
  ),
  geospatial: (
    <>
      <path d="M16 5l12 6-12 6-12-6z" strokeLinejoin="round" />
      <path d="M4 16l12 6 12-6" opacity=".75" strokeLinejoin="round" />
      <path d="M4 21l12 6 12-6" opacity=".5" strokeLinejoin="round" />
    </>
  ),
};

export default function ServiceIcon({ service, className }: { service: ServiceKey; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[service]}
    </svg>
  );
}
