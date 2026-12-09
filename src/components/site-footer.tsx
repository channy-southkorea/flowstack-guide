import Link from "next/link";
import { SITE, sortedArticles } from "@/data/articles";

export function SiteFooter() {
  const latest = sortedArticles().slice(0, 4);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                SV
              </span>
              <span>{SITE.name}</span>
            </Link>
            <p>{SITE.description}</p>
            <p style={{ marginTop: 12 }}>
              Prices on this site were read from vendor pricing pages on {SITE.pricingChecked}. Plans
              change without notice — confirm on the vendor&apos;s own page before you buy.
            </p>
          </div>
          <div className="footer-col">
            <h4>Latest guides</h4>
            <ul>
              {latest.map((a) => (
                <li key={a.slug}>
                  <Link href={`/guides/${a.slug}`}>{a.tools.join(" vs ")}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Site</h4>
            <ul>
              <li>
                <Link href="/guides">All guides</Link>
              </li>
              <li>
                <Link href="/about">How we evaluate</Link>
              </li>
              <li>
                <Link href="/disclosure">Affiliate disclosure</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-disclosure">
          <strong>Disclosure:</strong> Some links on this site are affiliate links, and we may earn a
          commission at no extra cost to you. That never changes the price you pay, and it never
          decides which tool we recommend — our comparison tables are built from published vendor
          pricing and documentation.
        </p>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name}. Independent tool research for B2B teams.
          </span>
          <span>Made for readers in the US, UK and EU.</span>
        </div>
      </div>
    </footer>
  );
}
