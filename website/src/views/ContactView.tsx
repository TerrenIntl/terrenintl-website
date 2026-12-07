import { Breadcrumbs } from "@/components/Blocks";
import { ContactList, QuoteCard } from "@/components/Quote";
import { whatsappUrl } from "@/content/site";
import type { Content } from "@/content/types";

export default function ContactView({ content }: { content: Content }) {
  const { contact, ui } = content;

  return (
    <>
      <section className="title-hero">
        <div className="shell">
          <Breadcrumbs content={content} name={ui.contact} path="/contact/" />
          <h1>{contact.title}</h1>
          <p className="lede">{contact.lede}</p>
        </div>
      </section>

      <section className="section quote-section">
        <div className="shell contact">
          <div>
            <ContactList content={content} />
            <a
              href={whatsappUrl(ui.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-ink contact-wa"
            >
              {contact.whatsappCta}
            </a>
            <h2 className="contact-tips-title">{contact.tipsTitle}</h2>
            <ul className="checklist">
              {contact.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
          <QuoteCard content={content} />
        </div>
      </section>
    </>
  );
}
