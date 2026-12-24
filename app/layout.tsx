import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { siteUrl, googleSiteVerification } from "@/lib/site";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "US Mortgage Calculator",
  url: siteUrl,
  logo: `${siteUrl}/icon-512.png`,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "US Mortgage Calculator",
  url: siteUrl,
  description: "Free US mortgage calculator for estimating principal, interest, property taxes, homeowners insurance, PMI, HOA, extra payments, and amortization.",
  publisher: { "@type": "Organization", name: "US Mortgage Calculator", url: siteUrl },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  alternates: { canonical: "/" },
  robots: process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
    ? { index: false, follow: false }
    : { index: true, follow: true },
  title: { default: "US Mortgage Calculator", template: "%s | US Mortgage Calculator" },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }, { url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  description: "Estimate your monthly mortgage payment with a free US mortgage calculator.",
  openGraph: {
    type: "website",
    siteName: "US Mortgage Calculator",
    title: "US Mortgage Calculator",
    description: "Estimate your monthly mortgage payment with taxes, insurance, PMI, HOA, and extra payments.",
    url: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/">US Mortgage Calculator</Link>
            <nav className="header-nav">
              <Link href="/states/">State calculators</Link>
              <Link href="/#calculator">Mortgage calculator</Link>
              <Link href="/mortgage-calculator-with-taxes-and-insurance/">Taxes &amp; insurance</Link>
              <Link href="/mortgage-guides/">Mortgage guides</Link>
              <Link href="/data-methodology/">Data &amp; methodology</Link>
              <Link href="/about/">About</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <span>© {new Date().getFullYear()} homeloancalculatorpro.com</span>
            <span>Estimates are educational and not a loan offer.</span>
            <nav className="footer-links">
              <Link href="/about/">About</Link>
              <Link href="/contact/">Contact</Link>
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <Link href="/terms/">Terms</Link>
              <Link href="/states/">All states</Link>
              <Link href="/mortgage-calculator-with-taxes-and-insurance/">Taxes &amp; insurance</Link>
              <Link href="/mortgage-guides/">Mortgage guides</Link>
              <Link href="/data-methodology/">Data &amp; methodology</Link>
              <Link href="/mortgage-calculator-extra-payments/">Extra payments</Link>
              <Link href="/mortgage-amortization-calculator/">Amortization</Link>
              <Link href="/mortgage-calculator-with-pmi/">PMI calculator</Link>
            </nav>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </body>
    </html>
  );
}
