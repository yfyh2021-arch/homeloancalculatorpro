import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
export const metadata: Metadata = {
  title: "Contact",
  description: "Contact US Mortgage Calculator with questions, corrections, or feedback about the website and its calculators.",
  alternates: { canonical: `${siteUrl}/contact/` },
};
export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return <main className="container legal-page">
    <header className="state-hero"><p className="eyebrow">We welcome your feedback</p><h1>Contact US Mortgage Calculator</h1><p className="lead">Send us a note about a calculator issue, data correction, accessibility concern, or suggestion for improving the site.</p></header>
    <section className="contact-panel">
      <h2>Get in touch</h2>
      {email ? <p>Email us at <a href={`mailto:${email}`}>{email}</a>.</p> : <><p>Our contact email has not yet been configured.</p><p className="muted">Before publishing, set <code>NEXT_PUBLIC_CONTACT_EMAIL</code> in your deployment environment to the mailbox you monitor, then rebuild the static site.</p></>}
      <h3>Helpful details to include</h3>
      <ul><li>The page URL and calculator field involved.</li><li>The steps needed to reproduce a technical issue.</li><li>The state or county name if you are reporting a local-data issue.</li><li>A brief description of your suggestion or question.</li></ul>
      <p className="fine">Please do not email passwords, Social Security numbers, bank account details, or other sensitive personal or financial information. We cannot provide individualized loan approval, legal, tax, or investment advice.</p>
    </section>
  </main>;
}
