import Link from "next/link";
import type { ReactNode } from "react";

/* --------------------------------------------------------------- disclosure */

export function Disclosure({ children }: { children?: ReactNode }) {
  return (
    <div className="disclosure" role="note">
      <span className="disclosure-icon" aria-hidden="true">
        FTC
      </span>
      <span>
        <strong>Disclosure:</strong> Some links on this site are affiliate links, and we may earn a
        commission at no extra cost to you.
        {children ? <> {children}</> : null}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ callout */

export function Callout({
  title,
  children,
  warn = false,
}: {
  title: string;
  children: ReactNode;
  warn?: boolean;
}) {
  return (
    <aside className={warn ? "callout callout-warn" : "callout"}>
      <div className="callout-title">{title}</div>
      {children}
    </aside>
  );
}

/* -------------------------------------------------------------- verdict box */

export function Verdict({
  label = "The verdict",
  headline,
  left,
  right,
}: {
  label?: string;
  headline: string;
  left: { title: string; items: string[] };
  right: { title: string; items: string[] };
}) {
  return (
    <div className="verdict-box">
      <span className="verdict-label">
        <span className="kicker-dot" aria-hidden="true" />
        {label}
      </span>
      <p className="verdict-headline">{headline}</p>
      <div className="verdict-split">
        <div>
          <h4>{left.title}</h4>
          <ul>
            {left.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{right.title}</h4>
          <ul>
            {right.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- table */

export function Table({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: (string | number)[][];
  caption?: string;
}) {
  return (
    <>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption ? <p className="table-caption">{caption}</p> : null}
    </>
  );
}

/* ----------------------------------------------------------------------- CTA */

export function CtaBox({
  heading,
  copy,
  href,
  button,
  secondary,
}: {
  heading: string;
  copy: string;
  href: string;
  button: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <div className="cta-box">
      <div className="cta-copy">
        <h3>{heading}</h3>
        <p>{copy}</p>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <a className="btn btn-primary" href={href} rel="sponsored nofollow noopener" target="_blank">
          {button} <span className="btn-arrow">↗</span>
        </a>
        {secondary ? (
          <a className="btn btn-ghost" href={secondary.href} rel="sponsored nofollow noopener" target="_blank">
            {secondary.label}
          </a>
        ) : null}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- pros/cons */

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="pros-cons">
      <div className="pc-card pc-good">
        <h4>What works</h4>
        <ul>
          {pros.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
      <div className="pc-card pc-bad">
        <h4>What doesn’t</h4>
        <ul>
          {cons.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- FAQ */

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div>
      {items.map((item) => (
        <div className="faq-item" key={item.q}>
          <h3 className="faq-q">{item.q}</h3>
          <p className="faq-a">{item.a}</p>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------- cards */

export function ArticleCard({
  href,
  category,
  date,
  title,
  excerpt,
  foot,
  feature = false,
  tools,
}: {
  href: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  foot: string;
  feature?: boolean;
  tools?: string[];
}) {
  return (
    <Link href={href} className={feature ? "card card-feature" : "card"}>
      <div>
        <div className="card-top">
          <span className="card-category">{category}</span>
          <span className="card-date">{date}</span>
        </div>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        {tools && tools.length > 1 ? (
          <div className="feature-tools" style={{ marginTop: 14 }}>
            {tools.map((t) => (
              <span className="tool-chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="card-foot">
        <span>{foot}</span>
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
