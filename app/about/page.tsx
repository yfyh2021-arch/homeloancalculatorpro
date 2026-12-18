import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
export const metadata: Metadata = {
  title: "About",
  description: "Learn why US Mortgage Calculator was created and how its free mortgage and homeownership tools are designed to help.",
  alternates: { canonical: `${siteUrl}/about/` },
};
export default function AboutPage() {
  return <main className="container legal-page">
    <header className="state-hero"><p className="eyebrow">About this website</p><h1>Make home financing easier to understand</h1><p className="lead">US Mortgage Calculator is an independent online resource built to help people explore mortgage payments and the costs of owning a home in the United States.</p></header>
    <article className="legal-content">
      <h2>Who we are</h2><p>US Mortgage Calculator is the name of this educational website and its collection of online calculators. We are not a bank, mortgage lender, broker, government agency, or financial advisory firm. We do not make loan decisions or issue mortgage offers.</p>
      <h2>Why we built this tool</h2><p>Buying a home involves more than a principal-and-interest payment. Property taxes, homeowners insurance, mortgage insurance, HOA dues, loan term, interest rate, and additional payments can all affect a household’s budget. We created this tool to make those moving parts easier to explore in one place, with clear assumptions and estimates that visitors can adjust.</p>
      <h2>What the calculator can help you explore</h2><ul><li>Estimate monthly principal and interest payments for common fixed-rate mortgage terms.</li><li>Include property tax, homeowners insurance, PMI, and HOA costs in an estimated housing payment.</li><li>Review loan balance, interest paid, and an amortization schedule.</li><li>Explore state-level homeownership cost information and county-level property-tax reference data where available.</li></ul>
      <h2>Our approach to information</h2><p>We aim to explain the assumptions behind calculations and identify when data is a benchmark rather than a property-specific figure. State and county statistics can differ from an individual property’s actual tax bill. Rates, fees, insurance premiums, and lender requirements vary by location, borrower, property, and loan program.</p>
      <h2>Important limitations</h2><p>Calculator results are estimates for educational and planning purposes only. They are not a loan quote, preapproval, underwriting decision, tax opinion, legal advice, or investment recommendation. Actual terms and costs should be confirmed with qualified lenders, insurers, tax authorities, and other relevant professionals.</p>
      <h2>Get in touch</h2><p>Found an issue, have a suggestion, or want to ask about the site? Visit our <a href="/contact/">Contact page</a>.</p>
    </article>
  </main>;
}
