import type { Metadata } from "next";
import Link from "next/link";
import { mortgageGuides } from "@/lib/mortgage-guides";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mortgage Guides: Payments, Taxes, Extra Payments & PMI",
  description: "Clear, practical guides to US mortgage payments, extra principal payments, property taxes, PITI, and private mortgage insurance.",
  alternates: { canonical: "/mortgage-guides/" },
};

export default function MortgageGuidesIndex() {
  return (
    <main className="container seo-calculator-page guide-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Mortgage guides</span></nav>
      <header className="state-hero seo-hero">
        <p className="eyebrow">Learn the numbers behind your mortgage</p>
        <h1>US Mortgage Guides</h1>
        <p className="lead">Understand how monthly mortgage payments work, how extra principal payments affect interest, and how property taxes and mortgage insurance change the cost of homeownership.</p>
      </header>
      <section className="content-section seo-content-section">
        <div className="related-calculators">
          {mortgageGuides.map((guide) => <Link className="related-calculator-card" href={`/mortgage-guides/${guide.slug}/`} key={guide.slug}><strong>{guide.h1}</strong><span>{guide.description}</span></Link>)}
        </div>
      </section>
      <section className="content-section seo-content-section">
        <h2>Use the guides with our calculators</h2>
        <p>Each guide explains the concepts and assumptions behind a common mortgage question. Use the linked calculator to test your own numbers.</p>
        <Link className="related-calculator-card guide-cta" href="/#calculator"><strong>Open the US Mortgage Calculator</strong><span>Estimate principal, interest, taxes, insurance, PMI, HOA, and additional principal payments.</span></Link>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "US Mortgage Guides", url: `${siteUrl}/mortgage-guides/`, isPartOf: { "@type": "WebSite", name: "US Mortgage Calculator", url: `${siteUrl}/` } }) }} />
    </main>
  );
}
