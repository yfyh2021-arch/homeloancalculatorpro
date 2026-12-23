import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mortgageGuides } from "@/lib/mortgage-guides";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return mortgageGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = mortgageGuides.find((item) => item.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/mortgage-guides/${guide.slug}/` },
    openGraph: { type: "article", title: guide.title, description: guide.description, url: `${siteUrl}/mortgage-guides/${guide.slug}/` },
  };
}

export default async function MortgageGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = mortgageGuides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const pageUrl = `${siteUrl}/mortgage-guides/${guide.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    mainEntityOfPage: pageUrl,
    publisher: { "@type": "Organization", name: "US Mortgage Calculator", url: siteUrl },
    author: { "@type": "Organization", name: "US Mortgage Calculator", url: siteUrl },
    about: ["US mortgages", "mortgage payments", "homeownership costs"],
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Mortgage Guides", item: `${siteUrl}/mortgage-guides/` },
      { "@type": "ListItem", position: 3, name: guide.h1, item: pageUrl },
    ],
  };

  return (
    <main className="container seo-calculator-page guide-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/mortgage-guides/">Mortgage guides</Link><span>/</span><span>{guide.h1}</span></nav>
      <header className="state-hero seo-hero">
        <p className="eyebrow">Mortgage knowledge guide</p>
        <h1>{guide.h1}</h1>
        <p className="lead">{guide.lead}</p>
        <p className="seo-trust-line">Educational guide · Worked examples · Reviewed against public consumer guidance</p>
      </header>

      {guide.sections.map((section) => (
        <section className="content-section seo-content-section" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.formula && <div className="guide-formula"><strong>Formula</strong><code>{section.formula}</code></div>}
          {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          {section.table && <div className="guide-table-wrap"><table className="guide-table"><tbody>{section.table.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.value}</td></tr>)}</tbody></table></div>}
        </section>
      ))}

      <section className="content-section seo-content-section faq-section">
        <h2>Frequently asked questions</h2>
        {guide.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>

      <section className="content-section seo-content-section">
        <h2>Try the related calculator</h2>
        <p>Use your own loan amount, interest rate, term, and cost assumptions to create an estimate.</p>
        <Link className="related-calculator-card guide-cta" href={guide.calculator.href}><strong>{guide.calculator.label}</strong><span>Open the free calculator. It runs in your browser and does not require an account.</span></Link>
      </section>

      <section className="content-section seo-content-section">
        <h2>Sources and further reading</h2>
        <ul>{guide.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a> <span className="muted">(Consumer Financial Protection Bureau)</span></li>)}</ul>
      </section>

      <p className="disclaimer">This guide provides general educational information, not a loan offer, rate quote, tax opinion, insurance quote, or financial advice. Calculations are illustrative and assume the stated inputs. Actual loan terms, servicing practices, taxes, insurance costs, and legal requirements may differ. Verify details with your lender, servicer, insurer, and local tax authority.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </main>
  );
}
