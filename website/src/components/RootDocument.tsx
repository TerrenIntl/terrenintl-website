import type { ReactNode } from "react";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import LeadTracking from "@/components/LeadTracking";
import MobileBar from "@/components/MobileBar";
import { FONTS_URL } from "@/content/site";
import { organizationSchema } from "@/lib/schema";
import type { Content } from "@/content/types";

/** The <html> document shared by the English and Arabic layouts. */
export default function RootDocument({
  content,
  children,
}: {
  content: Content;
  children: ReactNode;
}) {
  const { locale, ui } = content;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
        <JsonLd data={organizationSchema(content.home.metaDescription)} />
      </head>
      <body>
        <GoogleAnalytics />
        <LeadTracking />
        <a href="#content" className="skip-link">
          {ui.skip}
        </a>
        <SiteHeader
          locale={locale}
          ui={ui}
          services={content.services.map(({ key, number, name, navText }) => ({ key, number, name, navText }))}
        />
        <main id="content">{children}</main>
        <SiteFooter content={content} />
        <WhatsAppButton label={ui.whatsappLabel} message={ui.whatsappMessage} />
        <MobileBar content={content} />
      </body>
    </html>
  );
}
