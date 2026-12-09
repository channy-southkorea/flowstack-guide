import type { Metadata } from "next";
import { SITE, sortedArticles } from "@/data/articles";
import { ArticleCard, Disclosure, formatDate } from "@/components/ui";

export const metadata: Metadata = {
  title: "All guides — B2B SaaS comparisons and pricing breakdowns",
  description:
    "Every guide: automation platforms, AI voice, AI meeting notes, smart calendars and remote team time tracking — compared plan by plan with checked pricing.",
  alternates: { canonical: "/guides" },
  openGraph: {
    url: `${SITE.url}/guides`,
    title: "All guides — FlowStack Guide",
    description:
      "Automation, AI voice, AI meeting notes, calendars and time tracking, compared plan by plan.",
  },
};

export default function GuidesIndex() {
  const all = sortedArticles();
  const feature = all.find((a) => a.featured) ?? all[0];
  const rest = all.filter((a) => a.slug !== feature.slug);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Guides</span>
          </div>
          <h1 className="page-title">
            Every guide, newest first
          </h1>
          <p className="page-lede">
            {all.length} long-form comparisons across automation, AI audio, meeting notes, calendars
            and time tracking. Prices were last read from vendor pricing pages on{" "}
            {SITE.pricingChecked}.
          </p>
          <div style={{ maxWidth: 680 }}>
            <Disclosure />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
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
    </>
  );
}
