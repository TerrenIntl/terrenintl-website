import type { Metadata } from "next";
import type { ReactNode } from "react";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/SmoothScroll";
import HashScroll from "@/components/HashScroll";
import PageTransition from "@/components/PageTransition";
import MagneticButtons from "@/components/MagneticButtons";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://terrenintl.com"),
  title: {
    default: "Terren | Interiors, Engineering, Construction & Material Supply",
    template: "%s | Terren",
  },
  description:
    "Terren provides interior design, fit-out works, engineering, construction, material supply and industrial project support in Saudi Arabia.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Terren | Interiors, Engineering, Construction & Material Supply",
    description:
      "Interior design, fit-out works, engineering, construction, material supply and industrial project support in Saudi Arabia.",
    url: "https://terrenintl.com",
    siteName: "Terren",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Terren",
  alternateName: "Terren International",
  url: "https://terrenintl.com",
  logo: "https://terrenintl.com/images/terren-logo.png",
  image: "https://terrenintl.com/images/terren-logo.png",
  email: "info@terrenintl.com",
  telephone: "+966591992865",
  address: {
    "@type": "PostalAddress",
    addressCountry: "SA",
  },
  areaServed: "SA",
  description:
    "Terren provides interior design, fit-out works, engineering, construction, material supply and industrial project support in Saudi Arabia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <GoogleAnalytics />
        <SmoothScroll />
        <HashScroll />
        <PageTransition />
        <MagneticButtons />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}