import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/articles";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description:
    "How FlowStack Guide earns money: which links are affiliate links, what they cost you (nothing), and how we keep commissions out of our recommendations.",
  alternates: { canonical: "/disclosure" },
  openGraph: { url: `${SITE.url}/disclosure`, title: "Affiliate disclosure — FlowStack Guide" },
};

export default function DisclosurePage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Disclosure</span>
          </div>
          <h1 className="page-title">Affiliate disclosure</h1>
          <p className="page-lede">
            The short version: some links on this site are affiliate links, and we may earn a
            commission at no extra cost to you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="prose" style={{ maxWidth: "100%" }}>
            <p>
              {SITE.name} is an independent publication. We pay for the site by participating in
              affiliate programmes run by some of the software companies we write about. This page
              explains exactly what that means, in the form the US Federal Trade Commission expects
              from publishers (16 CFR Part 255).
            </p>

            <h2>What an affiliate link is</h2>
            <p>
              An affiliate link is a tracked link. If you click one and later buy a subscription, the
              vendor may pay us a commission or a referral fee. The price you pay is the same as if
              you had typed the vendor’s address yourself — affiliate links do not add a markup, and
              they do not change your plan, your trial or your support terms.
            </p>

            <h2>Where the links appear</h2>
            <p>
              Affiliate links appear as buttons and inline links inside guides, always labelled with a
              button or underlined link and always opening the vendor’s own site. Every guide repeats
              the disclosure at the top and at the bottom of the article. Our outbound redirects run
              through <code>/go/</code> addresses on this domain, which is how we swap in a partner
              link when a programme is approved.
            </p>

            <h2>What commissions do not buy</h2>
            <ul>
              <li>They do not buy a recommendation. Where a tool is worse value, the guide says so.</li>
              <li>They do not buy a ranking position in a comparison table.</li>
              <li>They do not remove a rival from the article.</li>
              <li>They do not change a published price or limit.</li>
            </ul>
            <p>
              Several guides recommend a tool whose programme pays less, or which has no programme at
              all, because that is where the maths led. When a guide covers two tools and only one has
              an affiliate programme, that is stated in the guide rather than hidden.
            </p>

            <h2>How we choose what to cover</h2>
            <p>
              We cover tools that teams actually evaluate — the ones that appear in procurement
              conversations, not the ones with the best payout. Inclusion is decided before we look at
              any programme terms, and a vendor cannot pay to be added, reworded or removed.
            </p>

            <h2>Prices and accuracy</h2>
            <p>
              Prices were read from the vendors’ own pricing pages on the date shown on each guide.
              Vendors change plans without notice, so always confirm on the vendor’s page before you
              buy. If you find a number that is out of date, the vendor is right and we want to correct
              ours.
            </p>

            <h2>Questions</h2>
            <p>
              If anything about how this site earns money is unclear, read{" "}
              <Link href="/about">how we evaluate tools</Link>, which describes the research method
              behind every guide.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
