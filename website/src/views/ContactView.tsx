import { Breadcrumbs } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";
import { CONTACT } from "@/content/site";
import type { Content } from "@/content/types";

export default function ContactView({ content }: { content: Content }) {
  const { contact, services, ui } = content;
  const whatsapp = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(ui.whatsappMessage)}`;

  return (
    <>
      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs content={content} name={ui.contact} path="/contact/" />
          <h1>{contact.title}</h1>
          <p className="lede">{contact.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="shell contact-grid">
          <div className="contact-aside">
            <dl>
              <div>
                <dt>{contact.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </dd>
              </div>
              <div>
                <dt>{contact.phoneLabel}</dt>
                {CONTACT.phones.map((phone) => (
                  <dd key={phone.tel}>
                    <a href={`tel:${phone.tel}`} dir="ltr">
                      {phone.label}
                    </a>
                  </dd>
                ))}
              </div>
              <div>
                <dt>{contact.locationLabel}</dt>
                <dd>{content.footer.location}</dd>
              </div>
            </dl>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="button button-line">
              {contact.whatsappCta}
            </a>
            <h2>{contact.tipsTitle}</h2>
            <ul className="checklist">
              {contact.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="quote-card">
            <h2>{content.home.formTitle}</h2>
            <ContactForm
              form={contact.form}
              services={services.map(({ key, name }) => ({ key, name }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
