import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE, articles, getArticle } from "@/data/articles";
import { Disclosure, formatDate } from "@/components/ui";
import { content } from "@/content";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${SITE.url}/guides/${article.slug}`;
  const ogImage = `/og/${article.slug}.png`;

  return {
    title: article.title,
    description: article.description,
    keywords: article.tools,
    alternates: { canonical: `/guides/${article.slug}` },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [`${SITE.name} Editorial`],
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [ogImage],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  const entry = content[slug];
  if (!article || !entry) notFound();

  const { Body, faq } = entry;
  const url = `${SITE.url}/guides/${article.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.headline,
        name: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        inLanguage: "en",
        author: { "@type": "Organization", name: `${SITE.name} Editorial`, url: SITE.url },
        publisher: { "@id": `${SITE.url}/#organization` },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: `${SITE.url}/og/${article.slug}.png`,
        about: article.tools.map((t) => ({ "@type": "SoftwareApplication", name: t })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
          { "@type": "ListItem", position: 3, name: article.headline, item: url },
        ],
      },
      ...(faq && faq.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <article>
        <header className="article-head">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/guides">Guides</Link>
              <span aria-hidden="true">/</span>
              <span>{article.category}</span>
            </nav>
            <h1 className="article-title">{article.headline}</h1>
            <p className="article-deck">{article.description}</p>
            <div className="meta-row">
              <span className="meta-strong">{SITE.name} Editorial</span>
              <span className="sep" aria-hidden="true" />
              <span>Updated {formatDate(article.updatedAt)}</span>
              <span className="sep" aria-hidden="true" />
              <span>{article.readMinutes} min read</span>
              <span className="sep" aria-hidden="true" />
              <span>Pricing checked {SITE.pricingChecked}</span>
            </div>
          </div>
        </header>

        <div className="container article-layout">
          <div>
            <Disclosure />
            <div className="prose" style={{ marginTop: 24 }}>
              <Body />
            </div>
            <div style={{ maxWidth: "68ch", marginTop: 40 }}>
              <Disclosure>
                Prices and plan limits were read from the vendors’ own pricing pages on{" "}
                {SITE.pricingChecked}. Vendors change plans without notice.
              </Disclosure>
            </div>
            <div className="article-foot">
              <span>
                Written and fact-checked by the {SITE.name} editorial team. Spotted an outdated
                price? <Link href="/about">Tell us how we check</Link>.
              </span>
              <Link href="/guides">← All guides</Link>
            </div>
          </div>

          <aside className="toc" aria-label="On this page">
            <div className="toc-label">On this page</div>
            <ol>
              {article.toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
