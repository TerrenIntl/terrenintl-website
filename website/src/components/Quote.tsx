import ContactForm from "@/components/ContactForm";
import { CONTACT, whatsappUrl } from "@/content/site";
import type { Content, ServiceKey } from "@/content/types";

/** Phone, WhatsApp and email for buyers who would rather not use a form. */
export function ContactLinks({ content }: { content: Content }) {
  const { ui } = content;
  return (
    <p className="contact-links">
      <a href={`tel:${CONTACT.phones[0].tel}`}>
        {ui.call} <bdi dir="ltr">{CONTACT.phones[0].label}</bdi>
      </a>
      <a href={whatsappUrl(ui.whatsappMessage)} target="_blank" rel="noopener noreferrer">
        {ui.whatsapp}
      </a>
      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
    </p>
  );
}

export function QuoteCard({ content, service }: { content: Content; service?: ServiceKey }) {
  const { home, contact, services } = content;
  return (
    <div className="quote-card">
      <h2>{home.formTitle}</h2>
      <ContactForm
        form={contact.form}
        services={services.map(({ key, name }) => ({ key, name }))}
        preselect={service}
      />
    </div>
  );
}

/** Closing section of a page: what to send, how to reach us and the form itself. */
export function QuoteSection({
  content,
  service,
  title,
  text,
  checklist,
}: {
  content: Content;
  service?: ServiceKey;
  title: string;
  text: string;
  checklist: string[];
}) {
  return (
    <section id="quote" className="section quote-section">
      <div className="shell split">
        <div>
          <div className="section-head">
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <ul className="checklist">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ContactLinks content={content} />
        </div>
        <QuoteCard content={content} service={service} />
      </div>
    </section>
  );
}
