import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import ContactView from "@/views/ContactView";

export const metadata = pageMetadata(en, "/contact/", en.contact.metaTitle, en.contact.metaDescription);

export default function Page() {
  return <ContactView content={en} />;
}
