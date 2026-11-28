import Link from "next/link";
import { CONTACT, localePath, whatsappUrl } from "@/content/site";
import type { Content } from "@/content/types";

export default function MobileBar({ content }: { content: Content }) {
  const { ui, locale } = content;
  return (
    <nav className="mobile-bar" aria-label={ui.contact}>
      <a href={`tel:${CONTACT.phones[0].tel}`}>{ui.call}</a>
      <a href={whatsappUrl(ui.whatsappMessage)} target="_blank" rel="noopener noreferrer">
        {ui.whatsapp}
      </a>
      <Link href={localePath(locale, "/contact/")} className="mobile-bar-quote">
        {ui.quote}
      </Link>
    </nav>
  );
}
