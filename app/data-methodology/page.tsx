import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Data Sources & Calculation Methodology | US Mortgage Calculator",
  description: "Learn how US Mortgage Calculator estimates principal and interest, property taxes, county benchmarks, insurance, PMI, and extra mortgage payments. Review source data and limitations.",
  alternates: { canonical: "/data-methodology/" },
  openGraph: { type: "article", title: "Data Sources & Calculation Methodology", description: "Review the data sources, formulas, assumptions, and limitations behind US Mortgage Calculator." },
};

const pageUrl = `${siteUrl}/data-methodology/`;
const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Data Sources & Calculation Methodology",
  url: pageUrl,
  description: "Sources, formulas, assumptions, and limitations for the US Mortgage Calculator tools and property-tax benchmarks.",
  publisher: { "@type": "Organization", name: "US Mortgage Calculator", url: siteUrl },
};

export default function DataMethodologyPage() {
  return (
    <main className="container legal-page">
      <header className="state-hero">
        <p className="eyebrow">Transparency &amp; methodology</p>
        <h1>Data Sources &amp; Calculation Methodology</h1>
        <p className="lead">This page explains the formulas, public data sources, assumptions, and limitations used by our mortgage calculators and state and county property-tax benchmarks.</p>
      </header>
      <div className="legal-content">
        <p><strong>Purpose:</strong> The website provides educational estimates to help visitors compare mortgage scenarios. It is not a lender, loan originator, tax authority, insurance provider, or source of personalized financial advice.</p>

        <h2>Mortgage principal and interest</h2>
        <p>For a fully amortizing fixed-rate loan with monthly payments, the scheduled principal-and-interest payment is calculated using the standard amortization formula:</p>
        <div className="methodology-formula"><code>M = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)</code></div>
        <ul>
          <li><strong>M</strong> is the monthly principal-and-interest payment.</li>
          <li><strong>P</strong> is the starting loan principal.</li>
          <li><strong>r</strong> is the monthly interest rate (annual nominal rate divided by 12).</li>
          <li><strong>n</strong> is the total number of monthly payments.</li>
        </ul>
        <p>This formula assumes a constant rate and regular monthly payments. It does not represent an adjustable-rate loan's future payment changes, lender fees, or the timing conventions of every loan servicer.</p>

        <h2>Monthly housing-cost components</h2>
        <p>When the relevant inputs are provided, the calculator can show principal and interest alongside estimated property taxes, homeowners insurance, manually entered private mortgage insurance (PMI), and HOA dues. Annual tax and insurance amounts are divided by 12 for a monthly planning estimate. HOA dues are treated as a separate entered monthly amount.</p>
        <p>PMI is a manual input. The calculator does not quote an insurer's or lender's PMI price and does not automatically determine when mortgage insurance can be cancelled. Closing costs, utilities, maintenance, and other property expenses are not automatically included unless explicitly entered in a relevant field.</p>

        <h2>State property-tax benchmarks</h2>
        <p>State pages display 2024 effective property-tax-rate benchmarks attributed to Tax Foundation analysis of U.S. Census Bureau American Community Survey (ACS) data. They also display median annual real-estate taxes paid from the 2024 ACS 5-year estimates, table B25103.</p>
        <ul>
          <li><a href="https://taxfoundation.org/data/all/state/property-taxes-by-state-county/" target="_blank" rel="noopener noreferrer">Tax Foundation: property taxes by state and county</a>.</li>
          <li><a href="https://data.census.gov/table/ACSDT5Y2024.B25103" target="_blank" rel="noopener noreferrer">U.S. Census Bureau: 2024 ACS 5-year table B25103</a>.</li>
          <li><a href="https://www.census.gov/data/developers/data-sets/acs-5year.html" target="_blank" rel="noopener noreferrer">U.S. Census Bureau: ACS 5-year data documentation</a>.</li>
        </ul>
        <p>The statewide effective rate is used only as an editable starting estimate for the calculator. The statewide median tax paid is contextual information and is not substituted for a property's actual bill. Neither figure is a parcel-specific tax rate, tax assessment, or guarantee of the amount due.</p>

        <h2>County property-tax planning benchmarks</h2>
        <p>The county lookup uses a compiled dataset published by Property Tax County and based on U.S. Census Bureau ACS 2020–2024 5-year estimates. The source dataset includes median real-estate taxes paid (ACS table B25103) and median owner-occupied home value (ACS table B25077) for county-equivalent areas where values are available.</p>
        <p>The displayed planning ratio is derived as:</p>
        <div className="methodology-formula"><code>County planning ratio = median real-estate taxes paid ÷ median owner-occupied home value × 100</code></div>
        <p>This is a ratio of two area-level medians. It is <strong>not</strong> the median of individual property tax rates, an official county tax rate, or a parcel-level tax calculation. The result can differ from an individual property's effective tax burden because assessments, exemptions, school districts, municipalities, special assessments, and reassessment rules vary.</p>
        <p>Dataset publisher and attribution: <a href="https://propertytaxcounty.com/data/" target="_blank" rel="noopener noreferrer">Property Tax County data</a>. The underlying public statistical source is the U.S. Census Bureau ACS. The county dataset is a planning reference; for an actual property, verify the latest bill and assessment with the county assessor, treasurer, or other local taxing authority.</p>

        <h2>Extra-payment and amortization estimates</h2>
        <p>Extra-payment scenarios model additional amounts as principal reduction according to the calculator's displayed assumptions. A recurring extra payment is applied in the modeled payment periods; one-time extra principal is applied according to the model's specified timing. Actual results can differ if a servicer holds funds, applies payments differently, charges fees, or uses different posting dates. Borrowers should confirm principal-only payment instructions with their servicer.</p>

        <h2>Data freshness and corrections</h2>
        <p>The state benchmarks currently identify the 2024 data year. The county lookup identifies the 2020–2024 ACS 5-year vintage. These datasets are not live feeds and should not be interpreted as current property-specific bills. We intend to review source vintages when updated releases become available, but do not claim that every source is updated in real time.</p>
        <p>If you find a broken source link, a suspected data issue, or an unclear calculation assumption, please contact us through the <Link href="/contact/">Contact page</Link> and include the relevant page and data point so it can be reviewed.</p>

        <h2>Related tools and guides</h2>
        <ul>
          <li><Link href="/">US Mortgage Calculator</Link></li>
          <li><Link href="/states/">State mortgage calculators</Link></li>
          <li><Link href="/mortgage-guides/">Mortgage guides</Link></li>
          <li><Link href="/mortgage-calculator-with-taxes-and-insurance/">Mortgage calculator with taxes and insurance</Link></li>
          <li><Link href="/mortgage-calculator-extra-payments/">Mortgage calculator extra payments</Link></li>
        </ul>
        <div className="legal-note">All calculations and data are provided for general educational and planning purposes. Verify loan terms with your lender, insurance costs with an insurer, and property taxes with the relevant local authority before making a financial decision.</div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
