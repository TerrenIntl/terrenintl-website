import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import ContactView from "@/views/ContactView";

export const metadata = pageMetadata(ar, "/contact/", ar.contact.metaTitle, ar.contact.metaDescription);

export default function Page() {
  return <ContactView content={ar} />;
}
