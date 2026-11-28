"use client";

import { useEffect, useRef } from "react";
import { CONTACT } from "@/content/site";
import type { Content, ServiceKey } from "@/content/types";

type Props = {
  form: Content["contact"]["form"];
  services: { key: ServiceKey; name: string }[];
  /** Service already chosen, for forms placed on a service page. */
  preselect?: ServiceKey;
};

/** Short quotation form. Labels are read by screen readers and shown as placeholders. */
export default function ContactForm({ form, services, preselect }: Props) {
  const selectRef = useRef<HTMLSelectElement>(null);
  const initial = services.find((service) => service.key === preselect)?.name ?? "";

  // Links such as /contact/?service=slope preselect the service.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("service");
    const match = services.find((service) => service.key === key);
    if (match && selectRef.current) selectRef.current.value = match.name;
  }, [services]);

  return (
    <form className="form" action={CONTACT.formEndpoint} method="POST">
      <input type="hidden" name="_subject" value={form.subject} />

      <label>
        <span className="sr-label">{form.name}</span>
        <input required name="name" type="text" autoComplete="name" placeholder={form.name} />
      </label>
      <label>
        <span className="sr-label">{form.phone}</span>
        <input required name="phone" type="tel" autoComplete="tel" dir="ltr" placeholder={form.phone} />
      </label>
      <label>
        <span className="sr-label">{form.email}</span>
        <input required name="email" type="email" autoComplete="email" dir="ltr" placeholder={form.email} />
      </label>
      <label>
        <span className="sr-label">{form.service}</span>
        <select ref={selectRef} required name="service-required" defaultValue={initial}>
          <option value="" disabled>
            {form.servicePlaceholder}
          </option>
          {services.map((service) => (
            <option key={service.key}>{service.name}</option>
          ))}
          <option>{form.general}</option>
        </select>
      </label>
      <label className="form-wide">
        <span className="sr-label">{form.message}</span>
        <textarea required name="message" rows={2} placeholder={form.message} />
      </label>

      <div className="form-wide">
        <button type="submit" className="button button-brass">
          {form.submit}
        </button>
      </div>
    </form>
  );
}
