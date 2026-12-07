"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "@/content/site";
import type { Content, ServiceKey } from "@/content/types";

type Props = {
  form: Content["contact"]["form"];
  services: { key: ServiceKey; name: string }[];
  /** Service already chosen, for forms placed on a service page. */
  preselect?: ServiceKey;
};

type Status = "idle" | "sending" | "sent" | "failed";

/** Quotation form. Sends to Formspree in the background and shows the result in place. */
export default function ContactForm({ form, services, preselect }: Props) {
  const selectRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const initial = services.find((service) => service.key === preselect)?.name ?? "";

  // Links such as /contact/?service=gpr preselect the service.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("service");
    const match = services.find((service) => service.key === key);
    if (match && selectRef.current) selectRef.current.value = match.name;
  }, [services]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(CONTACT.formEndpoint, {
        method: "POST",
        body: new FormData(element),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));
      element.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="form" action={CONTACT.formEndpoint} method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value={form.subject} />

      <label className="field">
        <span>
          {form.name} <b aria-hidden="true">*</b>
        </span>
        <input required name="name" type="text" autoComplete="name" placeholder={form.namePlaceholder} />
      </label>
      <label className="field">
        <span>{form.company}</span>
        <input name="company" type="text" autoComplete="organization" placeholder={form.companyPlaceholder} />
      </label>
      <label className="field">
        <span>
          {form.phone} <b aria-hidden="true">*</b>
        </span>
        <input required name="phone" type="tel" autoComplete="tel" dir="ltr" placeholder="+966 5X XXX XXXX" />
      </label>
      <label className="field">
        <span>{form.email}</span>
        <input name="email" type="email" autoComplete="email" dir="ltr" placeholder="name@company.com" />
      </label>
      <label className="field">
        <span>
          {form.service} <b aria-hidden="true">*</b>
        </span>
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
      <label className="field">
        <span>
          {form.region} <b aria-hidden="true">*</b>
        </span>
        <select required name="region" defaultValue="">
          <option value="" disabled>
            {form.regionPlaceholder}
          </option>
          {form.regions.map((region) => (
            <option key={region}>{region}</option>
          ))}
        </select>
      </label>
      <label className="field form-wide">
        <span>
          {form.message} <b aria-hidden="true">*</b>
        </span>
        <textarea required name="message" rows={4} placeholder={form.messagePlaceholder} />
      </label>

      <p className={`form-status form-status-${status}`} role="status">
        {status === "sent" ? form.sent : status === "failed" ? form.failed : ""}
      </p>

      <div className="form-wide">
        <button type="submit" className="button button-brass" disabled={status === "sending"}>
          {status === "sending" ? form.sending : form.submit}
        </button>
      </div>
    </form>
  );
}
