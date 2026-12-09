import Link from "next/link";
import type { Metadata } from "next";
import { SITE, sortedArticles } from "@/data/articles";
import { ArticleCard, formatDate } from "@/components/ui";

export const metadata: Metadata = {
  title: `${SITE.name} — independent B2B SaaS comparisons and pricing guides`,
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const all = sortedArticles();
  const feature = all.find((a) => a.featured) ?? all[0];
  const rest = all.filter((a) => a.slug !== feature.slug);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="kicker">
              <span className="kicker-dot" aria-hidden="true" />
              Pricing checked {SITE.pricingChecked}
            </span>
            <h1>
              Tool decisions,
              <br />
              <em>settled</em> in one read.
            </h1>
            <p className="hero-lede">
              We take the tools your team is already being pitched — automation, AI voice, meeting
              notes, calendars, time tracking — and price them plan by plan, limits included. No
              invented reviews, no “best of” lists padded with tools nobody buys.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/guides">
                Browse the guides <span className="btn-arrow">→</span>
              </Link>
              <Link className="btn btn-ghost" href="/guides/make-vs-zapier">
                Start with Make vs Zapier
              </Link>
            </div>
          </div>
          <aside className="hero-aside" aria-label="What is on the site">
            <div className="stat-row">
              <div>
                <div className="stat-value">{all.length}</div>
                <div className="stat-label">in-depth guides</div>
              </div>
              <div>
                <div className="stat-value">7</div>
                <div className="stat-label">tools priced to the plan</div>
              </div>
              <div>
                <div className="stat-value">0</div>
                <div className="stat-label">fake star ratings</div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.55 }}>
              Every table on this site is transcribed from the vendor&apos;s own pricing page, and the
              page tells you the date we read it.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Start here</h2>
            <Link className="section-link" href="/guides">
              All {all.length} guides
            </Link>
          </div>
          <div className="card-grid">
            <ArticleCard
              feature
              href={`/guides/${feature.slug}`}
              category={feature.category}
              date={formatDate(feature.publishedAt)}
              title={feature.headline}
              excerpt={feature.excerpt}
              foot={`${feature.readMinutes} min read · updated ${formatDate(feature.updatedAt)}`}
              tools={feature.tools}
            />
            {rest.map((a) => (
              <ArticleCard
                key={a.slug}
                href={`/guides/${a.slug}`}
                category={a.category}
                date={formatDate(a.publishedAt)}
                title={a.headline}
                excerpt={a.excerpt}
                foot={`${a.readMinutes} min read`}
                tools={a.tools}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">How these guides are built</h2>
            <Link className="section-link" href="/about">
              Read the method
            </Link>
          </div>
          <div className="method-grid">
            <div className="method">
              <span className="method-num">01</span>
              <h3>Vendor pages first</h3>
              <p>
                Plan names, prices and limits come from the official pricing page — not from a
                roundup that copied another roundup.
              </p>
            </div>
            <div className="method">
              <span className="method-num">02</span>
              <h3>Billable units, not headline prices</h3>
              <p>
                A cheap seat means nothing if the meter moves three times per run. We model the same
                workload on each platform.
              </p>
            </div>
            <div className="method">
              <span className="method-num">03</span>
              <h3>Say what we don’t know</h3>
              <p>
                No invented customer counts and no fabricated quotes. Where a number is the
                vendor&apos;s own claim, we label it as theirs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="banner">
        <div className="container banner-row">
          <h2>The cheapest plan is rarely the cheapest decision.</h2>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <Link className="btn btn-primary" href="/guides/remote-team-time-tracking">
              Build a remote team stack <span className="btn-arrow">→</span>
            </Link>
            <Link className="btn btn-ghost" href="/guides/meetgeek-vs-fireflies">
              Compare meeting tools
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
