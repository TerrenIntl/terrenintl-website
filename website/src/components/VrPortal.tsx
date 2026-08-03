"use client";

export default function VrPortal({
  tourUrl,
  thumbnailUrl,
  title,
}: {
  tourUrl: string;
  thumbnailUrl: string;
  title: string;
}) {
  // Keypano blocks iframe embedding (X-Frame-Options), confirmed by
  // testing — so this opens the real tour in a new tab rather than
  // promising an in-page embed that can't actually work.
  return (
    <a
      href={tourUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="vr-portal-launch"
      aria-label={`Open ${title} virtual tour`}
    >
      <img src={thumbnailUrl} alt="" aria-hidden="true" className="vr-portal-thumb" />
      <span className="vr-portal-scrim" aria-hidden="true" />
      <span className="vr-portal-icon" aria-hidden="true">
        <svg viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="29" stroke="rgba(215,168,79,0.9)" strokeWidth="1" />
          <path d="M25 20 L40 30 L25 40 Z" fill="rgba(215,168,79,0.95)" />
        </svg>
      </span>
      <span className="vr-portal-label">Enter Virtual Tour</span>
    </a>
  );
}
