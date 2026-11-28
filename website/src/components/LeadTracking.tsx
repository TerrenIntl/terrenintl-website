"use client";

import { useEffect } from "react";

/**
 * Reports enquiries to Google Analytics: "generate_lead" when a quotation form is sent,
 * "contact_click" when a visitor taps a phone number, email address or WhatsApp link.
 */
export default function LeadTracking() {
  useEffect(() => {
    const send = (name: string, details: Record<string, string>) => {
      if (typeof window.gtag === "function") window.gtag("event", name, details);
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const method = href.startsWith("tel:")
        ? "phone"
        : href.startsWith("mailto:")
          ? "email"
          : href.startsWith("https://wa.me/")
            ? "whatsapp"
            : null;
      if (method) send("contact_click", { method, page_path: window.location.pathname });
    };

    const onSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement;
      if (!form.classList.contains("form")) return;
      const service = new FormData(form).get("service-required");
      send("generate_lead", {
        service: typeof service === "string" ? service : "",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
