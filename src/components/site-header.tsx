import Link from "next/link";
import { SITE } from "@/data/articles";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
          <span className="brand-mark" aria-hidden="true">
            SV
          </span>
          <span>{SITE.name}</span>
          <span className="brand-sub">B2B SaaS, priced straight</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/guides">Guides</Link>
          <Link href="/about">How we work</Link>
          <Link href="/disclosure">Disclosure</Link>
          <Link href="/guides/make-vs-zapier" className="btn btn-ghost nav-cta">
            Start here
          </Link>
        </nav>
      </div>
    </header>
  );
}
