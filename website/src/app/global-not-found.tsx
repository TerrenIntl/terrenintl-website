import type { Metadata } from "next";
import Link from "next/link";
import { FONTS_URL } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Terren",
  robots: { index: false },
};

/* One 404 page for both languages, since each language has its own root layout. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>
        <main className="not-found">
          <img src="/images/terren-logo.png" alt="Terren" width={1437} height={246} />
          <h1>This page isn’t here.</h1>
          <p>The page may have moved or no longer exists.</p>
          <Link className="button button-brass" href="/">
            Go to the home page
          </Link>
          <p lang="ar" dir="rtl">
            هذه الصفحة غير موجودة. <a href="/ar/">العودة إلى الصفحة الرئيسية</a>
          </p>
        </main>
      </body>
    </html>
  );
}
