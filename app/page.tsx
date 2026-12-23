import Link from "next/link";
import type { Metadata } from "next";
import MortgageCalculator from "@/app/components/MortgageCalculator";
import { states } from "@/lib/states";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Mortgage Calculator – Estimate Your Monthly Payment",
  description: "Estimate your US mortgage payment with property taxes, homeowners insurance, PMI, HOA, and extra payments. Explore your amortization schedule and state tax estimates.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "US Mortgage Calculator",
    title: "Free Mortgage Calculator – Estimate Your Monthly Payment",
    description: "Estimate your US mortgage payment with taxes, insurance, PMI, HOA, and extra payments.",
  },
};

const calculators = [
  { href: "/mortgage-calculator-with-taxes-and-insurance/", title: "Mortgage Calculator with Taxes and Insurance", description: "Estimate PITI and your broader monthly housing cost." },
  { href: "/mortgage-calculator-extra-payments/", title: "Mortgage Calculator Extra Payments", description: "Explore earlier payoff and potential interest savings." },
  { href: "/mortgage-amortization-calculator/", title: "Mortgage Amortization Calculator", description: "Review your monthly schedule and annual totals." },
  { href: "/mortgage-calculator-with-pmi/", title: "Mortgage Calculator with PMI", description: "Include private mortgage insurance in your estimate." },
];

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "US Mortgage Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  url: siteUrl,
  description: "A free browser-based US mortgage calculator for estimating monthly principal and interest, property taxes, homeowners insurance, PMI, HOA, extra principal payments, and loan amortization.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Monthly mortgage payment estimates",
    "Property tax and homeowners insurance estimates",
    "PMI and HOA cost estimates",
    "Extra monthly and one-time principal payment scenarios",
    "Monthly mortgage amortization schedule",
    "CSV schedule export",
    "State and county property tax benchmarks",
  ],
};

export default function Home() {
  return (
    <main className="container">
      <header className="state-hero">
        <p className="eyebrow">Free home financing tool</p>
        <h1>US Mortgage Calculator</h1>
        <p className="lead">Estimate your monthly mortgage payment, understand the costs beyond principal and interest, and explore state-specific homebuying considerations.</p>
      </header>
      <div id="calculator">
        <MortgageCalculator stateName="United States" />
      </div>
      <section className="content-section">
        <h2>Explore mortgage calculators</h2>
        <p className="muted">Choose a calculator for the mortgage question you want to answer.</p>
        <div className="related-calculators">
          {calculators.map(item => (
            <Link className="related-calculator-card" key={item.href} href={item.href}>
              <strong>{item.title}</strong><span>{item.description}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>Learn about mortgages</h2>
        <p className="muted">Understand the numbers behind your monthly payment with practical mortgage guides and worked examples.</p>
        <div className="related-calculators">
          <Link className="related-calculator-card" href="/mortgage-guides/"><strong>Explore US mortgage guides</strong><span>Learn about payment calculations, extra principal payments, property taxes, PITI, and PMI.</span></Link>
        </div>
      </section>
      <section className="state-directory">
        <h2>Choose your state</h2>
        <p className="muted">Open a state calculator for localized homeownership cost guidance.</p>
        <div className="state-links">
          {states.map(s => <Link key={s.slug} href={`/states/${s.slug}/`}>{s.name}</Link>)}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }} />
    </main>
  );
}
