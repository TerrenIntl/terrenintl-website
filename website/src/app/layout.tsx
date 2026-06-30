import GoogleAnalytics from "@/components/GoogleAnalytics";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import GoogleAnalytics from "@/components/GoogleAnalytics";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}