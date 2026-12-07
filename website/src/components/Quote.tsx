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

const icons = {
  mail: <path d="M3 5h18v14H3zM3 7l9 6 9-6" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" />
  ),
  pin: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
    </>
  ),
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <span className="ic">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {icons[name]}
      </svg>
    </span>
  );
}

/** Email, phone numbers and location as a column of tiles. */
export function ContactList({ content }: { content: Content }) {
  const { contact, footer } = content;
  return (
    <div className="contact-list">
      <a href={`mailto:${CONTACT.email}`}>
        <Icon name="mail" />
        <span>
          <small>{contact.emailLabel}</small>
          <strong>{CONTACT.email}</strong>
        </span>
      </a>
      {CONTACT.phones.map((phone, i) => (
        <a key={phone.tel} href={`tel:${phone.tel}`}>
          <Icon name="phone" />
          <span>
            <small>{i === 0 ? contact.form.phone : contact.phoneLabel}</small>
            <strong dir="ltr">{phone.label}</strong>
          </span>
        </a>
      ))}
      <div>
        <Icon name="pin" />
        <span>
          <small>{contact.locationLabel}</small>
          <strong>{footer.location}</strong>
        </span>
      </div>
    </div>
  );
}

export function QuoteCard({ content, service }: { content: Content; service?: ServiceKey }) {
  const { home, contact, services } = content;
  return (
    <div className="rfq">
      <h2>{home.formTitle}</h2>
      <p>{home.requiredNote}</p>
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
      <div className="shell contact">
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
          <ContactList content={content} />
        </div>
        <QuoteCard content={content} service={service} />
      </div>
    </section>
  );
}
