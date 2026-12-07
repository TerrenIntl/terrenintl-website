import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { localePath } from "@/content/site";
import { breadcrumbSchema } from "@/lib/schema";
import type { Content, Faq, Table } from "@/content/types";

export function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

/** A table on wide screens; each row becomes a labelled card on phones. */
export function DataTable({ table }: { table: Table }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {table.head.map((cell, i) => (
            <th key={i} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row[0]}>
            <th scope="row">{row[0]}</th>
            {row.slice(1).map((cell, i) => (
              <td key={i} data-label={table.head[i + 1]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Visible trail back to the home page, mirrored in structured data. */
export function Breadcrumbs({
  content,
  name,
  path,
  parent,
}: {
  content: Content;
  name: string;
  path: string;
  /** Optional middle step, e.g. "Locations" on a city page. English path. */
  parent?: { name: string; path: string };
}) {
  const { locale, ui } = content;
  const trail = [
    { name: ui.home, path: localePath(locale, "/") },
    ...(parent ? [{ name: parent.name, path: localePath(locale, parent.path) }] : []),
    { name, path: localePath(locale, path) },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav className="breadcrumbs" aria-label="breadcrumb">
        {trail.slice(0, -1).map((step) => (
          <span key={step.path} className="crumb">
            <Link href={step.path}>{step.name}</Link>
            <span aria-hidden="true">/</span>
          </span>
        ))}
        <span aria-current="page">{name}</span>
      </nav>
    </>
  );
}

export function CtaBand({ content }: { content: Content }) {
  const { cta, locale } = content;
  return (
    <section className="cta-band">
      <div className="shell cta-row">
        <div>
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
        </div>
        <div className="actions">
          <Link href={localePath(locale, "/contact/")} className="button button-ink">
            {cta.primary}
          </Link>
          <Link href={localePath(locale, "/process/")} className="button button-line">
            {cta.secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
