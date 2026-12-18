import Link from "next/link";
import type { Metadata } from "next";
import MortgageCalculator from "@/app/components/MortgageCalculator";
import { siteUrl } from "@/lib/site";

type FAQ = { question: string; answer: string };
type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
export type CalculatorSeoConfig = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lead: string;
  calculatorHeading: string;
  calculatorDescription: string;
  sections: Section[];
  faqs: FAQ[];
};

export function calculatorMetadata(config: CalculatorSeoConfig): Metadata {
  return {
    title: config.title,
    description: config.description,
    alternates: { canonical: `/${config.slug}/` },
    openGraph: { title: config.title, description: config.description, type: "website", url: `${siteUrl}/${config.slug}/` },
  };
}

const related = [
  { href: "/mortgage-calculator-with-taxes-and-insurance/", label: "Mortgage Calculator with Taxes and Insurance", description: "Estimate a fuller monthly housing payment." },
  { href: "/mortgage-calculator-extra-payments/", label: "Mortgage Calculator Extra Payments", description: "Compare additional principal payments and interest savings." },
  { href: "/mortgage-amortization-calculator/", label: "Mortgage Amortization Calculator", description: "Review monthly and annual loan repayment details." },
  { href: "/mortgage-calculator-with-pmi/", label: "Mortgage Calculator with PMI", description: "Include private mortgage insurance in the estimate." },
];

export default function CalculatorSeoPage({ config }: { config: CalculatorSeoConfig }) {
  const pageUrl = `${siteUrl}/${config.slug}/`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: config.h1, item: pageUrl },
    ],
  };
  const webPage = { "@context": "https://schema.org", "@type": "WebPage", name: config.h1, description: config.description, url: pageUrl, isPartOf: { "@type": "WebSite", name: "US Mortgage Calculator", url: `${siteUrl}/` } };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: config.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };

  return (
    <main className="container seo-calculator-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{config.h1}</span></nav>
      <header className="state-hero seo-hero">
        <p className="eyebrow">{config.eyebrow}</p>
        <h1>{config.h1}</h1>
        <p className="lead">{config.lead}</p>
        <p className="seo-trust-line">Free estimate · Runs in your browser · No account required</p>
      </header>

      <div id="calculator">
        <MortgageCalculator stateName="United States" heading={config.calculatorHeading} description={config.calculatorDescription} />
      </div>

      {config.sections.map((section) => (
        <section className="content-section seo-content-section" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
        </section>
      ))}

      <section className="content-section seo-content-section">
        <h2>Related mortgage calculators</h2>
        <div className="related-calculators">
          {related.filter((item) => item.href !== `/${config.slug}/`).map((item) => (
            <Link href={item.href} className="related-calculator-card" key={item.href}>
              <strong>{item.label}</strong><span>{item.description}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section seo-content-section faq-section">
        <h2>Frequently asked questions</h2>
        {config.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>

      <p className="disclaimer">Disclaimer: This calculator provides educational estimates, not a loan offer, rate quote, tax opinion, insurance quote, or financial advice. Actual payments depend on your loan terms, property, lender, local taxes, insurance coverage, and payment processing practices. Verify figures with your lender, insurer, and local tax authority.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}
