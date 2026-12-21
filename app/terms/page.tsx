import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the terms governing use of the US Mortgage Calculator website and its educational mortgage and homeownership tools.",
  alternates: { canonical: `${siteUrl}/terms/` },
  openGraph: { type: "website", title: "Terms of Use", description: "Terms governing use of US Mortgage Calculator.", url: `${siteUrl}/terms/` },
};

export default function TermsPage() {
  return (
    <main className="container legal-page">
      <header className="state-hero">
        <p className="eyebrow">Website policies</p>
        <h1>Terms of Use</h1>
        <p className="lead">These terms explain the conditions for accessing and using US Mortgage Calculator and its educational tools.</p>
        <p className="muted">Last updated: December 21, 2026</p>
      </header>
      <article className="legal-content">
        <h2>1. Acceptance of these terms</h2>
        <p>By accessing or using this website, you agree to these Terms of Use. If you do not agree, do not use the website. We may update these terms from time to time; the revised version will be posted on this page with an updated date.</p>

        <h2>2. Educational tools only; no financial, tax, or legal advice</h2>
        <p>The calculators, examples, articles, state information, and other materials on this website are provided for general educational and planning purposes only. They are not a loan offer, credit decision, commitment to lend, mortgage rate quote, financial recommendation, tax advice, insurance advice, or legal advice. Use of the website does not create a lender-client, adviser-client, or other professional relationship.</p>
        <p>Calculator outputs are estimates based on the information and assumptions entered by the user and the calculation methods described on the relevant page. Results may differ from figures provided by a lender, servicer, insurer, tax authority, or other professional. Do not make a purchase, borrowing, refinancing, tax, or other financial decision solely on the basis of an estimate from this website.</p>

        <h2>3. Your responsibility to verify information</h2>
        <p>You are responsible for checking the accuracy and completeness of information you enter and for independently verifying results before relying on them. Interest rates, taxes, insurance premiums, mortgage insurance, HOA dues, fees, payment dates, and loan terms vary by property, location, borrower, lender, insurer, and time. Data presented as state, county, or other benchmarks may be historical or statistical and may not represent the tax bill, assessment, premium, or costs for a particular property.</p>
        <p>Confirm property-tax information with the relevant assessor or taxing authority, insurance costs with a licensed insurer, and loan terms and payment application with your lender or servicer. Review official loan disclosures and agreements before making a decision.</p>

        <h2>4. Permitted use</h2>
        <p>You may use this website for lawful personal, informational, and non-commercial evaluation. You agree not to misuse the website, interfere with its operation or security, attempt unauthorized access, introduce malicious code, scrape or collect information in a manner that disrupts the service, or use the website in violation of applicable law or another person’s rights.</p>

        <h2>5. Intellectual property</h2>
        <p>Unless otherwise stated, the website’s original text, design, branding, and software are owned by or licensed to the website operator and are protected by applicable intellectual-property laws. You may view and use the tools for their intended purpose. You may not reproduce, republish, distribute, commercially exploit, or create derivative works from website materials without prior permission, except where applicable law permits.</p>

        <h2>6. Third-party information and links</h2>
        <p>The website may display or link to information, datasets, tools, advertisements, or services provided by third parties. We do not control and are not responsible for third-party content, availability, accuracy, policies, products, or services. A link or advertisement does not constitute an endorsement. Your dealings with third parties are between you and those parties and may be governed by their own terms and privacy policies.</p>

        <h2>7. Website availability and changes</h2>
        <p>We may modify, suspend, restrict, or discontinue any part of the website or its features at any time. We do not promise that the website will always be available, uninterrupted, error-free, current, or compatible with every device or browser. We may correct errors and update calculator methods or data without notice.</p>

        <h2>8. Disclaimer of warranties</h2>
        <p>To the fullest extent permitted by applicable law, the website and its content are provided “as is” and “as available,” without warranties of any kind, whether express, implied, or statutory, including warranties of accuracy, completeness, availability, merchantability, fitness for a particular purpose, and non-infringement. Nothing in these terms excludes a warranty or right that cannot lawfully be excluded.</p>

        <h2>9. Limitation of liability</h2>
        <p>To the fullest extent permitted by applicable law, the website operator will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, data, business, or opportunity arising from or related to your use of, or inability to use, this website. This includes reliance on calculator estimates, third-party data, or linked services. Nothing in these terms limits liability that cannot lawfully be limited.</p>

        <h2>10. Privacy</h2>
        <p>Your use of the website is also subject to our <a href="/privacy-policy/">Privacy Policy</a>, which explains how information, cookies, and advertising technologies may be handled.</p>

        <h2>11. Changes to these terms</h2>
        <p>We may revise these terms to reflect changes to the website, our practices, or applicable requirements. The “Last updated” date indicates when this page was most recently revised. Your continued use of the website after revised terms are posted means you accept the updated terms, to the extent permitted by applicable law.</p>

        <h2>12. Contact</h2>
        <p>If you have questions about these terms, please use the information on our <a href="/contact/">Contact page</a>.</p>
      </article>
    </main>
  );
}
