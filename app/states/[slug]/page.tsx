import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { states, getState } from "@/lib/states";
import MortgageCalculator from "@/app/components/MortgageCalculator";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() { return states.map(s => ({ slug:s.slug })); }
export async function generateMetadata({ params }:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug}=await params; const s=getState(slug); if(!s) return {};
  const title=`${s.name} Mortgage Calculator | Estimate Your Monthly Payment`;
  const description=`Use the ${s.name} mortgage calculator to estimate monthly principal, interest, property tax, homeowners insurance, and HOA costs. Compare loan terms and home budgets.`;
  return { title, description, alternates:{canonical:`/states/${s.slug}/`}, openGraph:{title,description,type:"website"} };
}
export default async function StatePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const s=getState(slug); if(!s) notFound();
  const faqs=[
    {q:`How do I calculate a mortgage payment in ${s.name}?`,a:"Enter the purchase price, down payment, interest rate, and loan term. Add the property's annual tax bill, an insurance quote, and HOA dues to estimate a broader monthly housing cost."},
    {q:`Are property taxes the same throughout ${s.name}?`,a:"No. Property taxes are generally determined by local assessment and taxing jurisdictions. Use the latest bill or a property-specific estimate for the address you are considering."},
    {q:`Does this ${s.name} calculator include homeowners insurance?`,a:"Yes. Enter an annual insurance estimate to include a monthly insurance amount. For a realistic budget, request a quote for the exact property and required coverage."},
    {q:"Does this estimate include PMI and closing costs?",a:"This basic estimate does not include private mortgage insurance, closing costs, utilities, maintenance, or other optional charges. Add these separately when comparing affordability."}
  ];
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))};
  const pageSchema={"@context":"https://schema.org","@type":"WebPage",name:`${s.name} Mortgage Calculator`,description:`Mortgage payment calculator for homebuyers in ${s.name}.`,about:{"@type":"AdministrativeArea",name:s.name},dateModified:"2026-12-15"};
  const breadcrumbSchema={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem",position:1,name:"Home",item:`${siteUrl}/`},{"@type":"ListItem",position:2,name:"State calculators",item:`${siteUrl}/states/`},{"@type":"ListItem",position:3,name:`${s.name} Mortgage Calculator`,item:`${siteUrl}/states/${s.slug}/`}]};
  return <main className="container">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/states/">State calculators</Link><span>/</span><span>{s.name}</span></nav>
    <header className="state-hero"><p className="eyebrow">{s.region} · {s.abbr}</p><h1>{s.name} Mortgage Calculator</h1><p className="lead">Estimate your monthly mortgage payment in {s.name}. Look up county-level Census property-tax benchmarks, then add principal and interest, homeowners insurance, and HOA fees to build a more complete homeownership budget.</p><p className="muted">State capital: {s.capital}</p></header>
    <MortgageCalculator stateName={s.name} effectiveTaxRate={s.effectivePropertyTaxRate2024} initialStateAbbr={s.abbr}/>
    <section className="tax-benchmark"><div><p className="eyebrow">2024 state-level benchmark</p><h2>{s.effectivePropertyTaxRate2024.toFixed(2)}% effective property tax rate</h2><p>Median annual real estate taxes paid: <strong>{new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(s.medianAnnualPropertyTax2024)}</strong></p><p className="fine">These are statewide statistical benchmarks, not the tax rate or tax bill for an individual home. The calculator uses the effective rate as an initial estimate; replace it with the property's current tax bill or a local assessor estimate.</p><p className="fine">Data year: 2024. Effective rate: Tax Foundation analysis of Census ACS data. Median tax paid: U.S. Census Bureau, ACS 2024 5-year estimates, table B25103.</p><p className="fine"><a href="https://taxfoundation.org/data/all/state/property-taxes-by-state-county/" target="_blank" rel="noopener noreferrer">View state and county property-tax data at Tax Foundation</a> · <a href="https://data.census.gov/table/ACSDT5Y2024.B25103" target="_blank" rel="noopener noreferrer">View Census ACS property-tax table</a></p></div></section>
    <section className="content-section"><h2>County property tax lookup in {s.name}</h2><p>Select a county in the calculator to load its 2020–2024 ACS 5-year median real estate taxes paid and median owner-occupied home value. The tool derives a ratio of those two medians as a planning proxy and applies it to your entered home price. This is not an official county tax rate and does not account for parcel assessments, exemptions, school districts, municipalities, or special levies. For a purchase decision, verify the current bill with the county assessor or treasurer.</p></section>
    <section className="content-section"><h2>Understanding homeownership costs in {s.name}</h2><p>{s.overview}</p><p>{s.consideration}</p><p>Your actual mortgage rate depends on factors such as credit profile, down payment, loan type, points, lender pricing, and market conditions. This page does not publish a guaranteed or live {s.name} mortgage rate. Compare current Loan Estimates from multiple lenders using the same assumptions.</p></section>
    <section className="content-section"><h2>What to include in your {s.name} mortgage budget</h2><div className="info-grid"><article><h3>Principal and interest</h3><p>The loan amount, interest rate, and repayment term determine the scheduled principal-and-interest payment. A larger down payment or shorter term can change both the payment and lifetime interest.</p></article><article><h3>Property taxes</h3><p>Tax bills depend on local assessments and taxing jurisdictions. Use the property's current tax bill as a starting point, and ask whether a sale or reassessment could change it.</p></article><article><h3>Homeowners insurance</h3><p>Insurance premiums depend on the home's location, age, construction, coverage, deductible, and risk profile. Use a quote for the specific address rather than a statewide average.</p></article><article><h3>HOA and other costs</h3><p>Condo, planned-community, or neighborhood dues may be separate from the mortgage payment. Also budget for PMI when applicable, utilities, repairs, and closing costs.</p></article></div></section>
    <section className="content-section"><h2>Homebuying considerations in {s.name}</h2><p>{s.consideration}</p><p>Before making an offer, confirm the property's tax history, insurance availability, association documents, and any special assessments. Ask your lender for a written Loan Estimate and compare the rate, APR, fees, cash to close, and monthly payment.</p></section>
    <section className="content-section"><h2>{s.name} mortgage calculator FAQs</h2>{faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    <section className="state-directory"><h2>Mortgage calculators by state</h2><div className="state-links">{states.map(x=><Link key={x.slug} href={`/states/${x.slug}/`}>{x.name}</Link>)}</div></section>
    <p className="disclaimer">Disclaimer: This tool is for educational and planning purposes only. It is not a commitment to lend, a rate quote, tax advice, or legal advice. Actual payments and costs depend on lender terms, property details, local taxes, insurance, and other circumstances.</p>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(pageSchema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}}/>
  </main>;
}
