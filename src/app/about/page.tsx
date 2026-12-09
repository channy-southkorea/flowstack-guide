import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/articles";

export const metadata: Metadata = {
  title: "How we evaluate tools — editorial standards",
  description:
    "FlowStack Guide’s research method: which sources we use, how we price a workload, what we refuse to publish, and how affiliate links are separated from recommendations.",
  alternates: { canonical: "/about" },
  openGraph: { url: `${SITE.url}/about`, title: "How we evaluate tools — FlowStack Guide" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>How we work</span>
          </div>
          <h1 className="page-title">A comparison site that shows its sources</h1>
          <p className="page-lede">
            Most software roundups are written from other roundups. Ours are written from the
            vendors’ own pricing pages and documentation, and we put the check date on every table so
            you can see how stale a number is.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="method-grid">
            <div className="method">
              <span className="method-num">01</span>
              <h3>Official pages first</h3>
              <p>
                Plan names, prices, limits and feature gates come from the vendor’s own pricing page,
                help centre or published plan data — never from a third-party review. Where a detail
                differs between two vendor pages, we say so in the article.
              </p>
            </div>
            <div className="method">
              <span className="method-num">02</span>
              <h3>We price a workload, not a logo</h3>
              <p>
                A headline price tells you almost nothing when one product bills per credit and
                another per task. Every guide includes at least one worked example with real
                arithmetic you can redo with your own numbers.
              </p>
            </div>
            <div className="method">
              <span className="method-num">03</span>
              <h3>Vendor claims are labelled</h3>
              <p>
                When a company says it has 600,000 users or saves 7.6 hours a week, we attribute it to
                them. We do not convert marketing claims into our own findings, and we do not invent
                customer quotes or star ratings.
              </p>
            </div>
            <div className="method">
              <span className="method-num">04</span>
              <h3>Disadvantages get equal space</h3>
              <p>
                Each review has a “what doesn’t work” section, and each comparison names the workload
                where the loser wins. If we cannot find a real weakness, we have not looked hard
                enough.
              </p>
            </div>
          </div>

          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: 500, fontSize: "1.6rem", marginTop: 48 }}>
            What we do not do
          </h2>
          <ul style={{ paddingLeft: "1.1em", color: "var(--ink-soft)", lineHeight: 1.7 }}>
            <li>We do not claim hands-on testing we have not done. These guides are desk research.</li>
            <li>We do not publish invented user counts, fake screenshots or fabricated testimonials.</li>
            <li>We do not rank a tool higher because its affiliate programme pays more.</li>
            <li>We do not hide a price change to keep an old article looking current.</li>
          </ul>

          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: 500, fontSize: "1.6rem", marginTop: 40 }}>
            How the site is funded
          </h2>
          <p style={{ color: "var(--ink-soft)", lineHeight: 1.7 }}>
            Some outbound links are affiliate links: if you sign up through them, the vendor may pay us
            a commission at no extra cost to you. That commission never changes the price you see, and
            it does not decide the recommendation — in several guides the tool we recommend is the one
            with the smaller or non-existent programme. Every page carries the disclosure, and the{" "}
            <Link href="/disclosure" style={{ color: "var(--accent-ink)" }}>
              full disclosure
            </Link>{" "}
            explains the mechanics.
          </p>

          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: 500, fontSize: "1.6rem", marginTop: 40 }}>
            Corrections
          </h2>
          <p style={{ color: "var(--ink-soft)", lineHeight: 1.7 }}>
            Pricing changes constantly. If a number on this site no longer matches the vendor’s page,
            the vendor’s page is right and we want to fix ours. Each guide shows the date its prices
            were last read; when we re-check a guide, that date changes and the table is updated in
            place.
          </p>

          <div className="btn-row">
            <Link className="btn btn-primary" href="/guides">
              Read the guides <span className="btn-arrow">→</span>
            </Link>
            <Link className="btn btn-ghost" href="/disclosure">
              Affiliate disclosure
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
