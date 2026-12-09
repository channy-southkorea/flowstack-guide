import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/articles";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What FlowStack Guide collects: no analytics scripts, no advertising trackers, no accounts. Here is what the server and affiliate redirects see.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: `${SITE.url}/privacy`, title: "Privacy — FlowStack Guide" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Privacy</span>
          </div>
          <h1 className="page-title">Privacy</h1>
          <p className="page-lede">
            This site has no accounts, no newsletter form, no analytics scripts and no advertising
            trackers. Here is what is left.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="prose" style={{ maxWidth: "100%" }}>
            <h2>What we collect</h2>
            <p>
              Nothing you type, because there is nothing to type. We do not set cookies for
              advertising, we do not run a third-party analytics pixel, and we do not build a profile
              of your visit.
            </p>

            <h2>What the server sees</h2>
            <p>
              Like any website, the hosting platform records standard request data — IP address, user
              agent, requested path and timestamp — to serve pages and to defend against abuse. Those
              logs are kept for a short operational period and are not sold or combined with other
              data.
            </p>

            <h2>Affiliate redirects</h2>
            <p>
              Outbound links go through <code>/go/</code> addresses on this domain before sending you
              to the vendor. That redirect records the click in server logs. Once you land on the
              vendor’s site, their privacy policy applies, including any cookies they set to attribute
              a referral. We do not receive your name, email or payment details from them.
            </p>

            <h2>Third parties</h2>
            <p>
              Fonts are served with the site build rather than from a third-party font CDN. The only
              external destinations are the vendor sites you choose to open.
            </p>

            <h2>Your rights</h2>
            <p>
              Because we do not hold personal data about readers, there is nothing to export or erase.
              If you believe server logs contain your personal data and want to exercise a GDPR or CCPA
              right, contact the site operator through the hosting account associated with this
              domain.
            </p>

            <h2>Changes</h2>
            <p>
              If this site ever adds analytics or a newsletter, this page will say so before it ships.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
