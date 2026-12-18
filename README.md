# US Mortgage Calculator — 50 State SEO Pages

## Included
- 50 statically generated state routes: `/states/alabama/` through `/states/wyoming/`
- State directory at `/states/`
- Shared client-side V1.1 mortgage calculator engine used by the home page and all 50 state pages
- Unique state-specific title, meta description, overview, ownership-cost notes, and FAQ copy
- FAQPage and WebPage JSON-LD
- Canonical URL metadata and responsive layout
- Static export configuration (`output: 'export'`)

## Run locally
```bash
npm install
npm run dev
```

## Build static site
```bash
npm run build
```
The static export is written to `out/`. Deploy that directory to a static host such as Vercel.

## Before production
1. Replace `https://www.example.com` in `app/layout.tsx` with the production domain.
2. Replace the placeholder domain in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts`. The sitemap and robots routes are included. Add favicon, Open Graph image, About, Contact, Privacy, Terms, and Disclaimer pages before launch.
3. Add a real source and update timestamp if publishing market-rate data. This starter intentionally does not invent state mortgage rates or property-tax percentages.
4. Have state-specific tax and insurance copy reviewed before presenting it as legal, tax, or insurance guidance.
5. Add analytics and AdSense only after the site has substantial original content and passes the relevant policy review. Keep ads clearly separated from calculator controls.
6. Add PMI, closing costs, points, loan-type assumptions, and an amortization table if these are part of the production product scope.

## Calculation scope
V1.1 includes down payment amount/percentage sync, 5/10/15/20/30-year terms, first-payment month, taxes, insurance, PMI, HOA, monthly and one-time extra principal, standard-vs-accelerated payoff comparison, monthly amortization, annual summary, year filter, CSV export, and print. Property costs are added to the housing estimate but excluded from loan interest. PMI is manually entered; automatic PMI cancellation is not modeled.


## State tax benchmarks and Google indexing
See `SEO-AND-TAX-DATA.md` for data definitions, source links, limitations, production environment variables, and Google Search Console launch steps. The state pages display 2024 effective property-tax rates and 2024 ACS median taxes paid; the calculator uses the effective rate only as an editable starting estimate. It is not a county- or parcel-specific tax quote.

### County property-tax lookup data

The state/county selector uses a build-time static dataset. `npm run dev` and `npm run build` download and normalize the 2020–2024 ACS county property-tax CSV from Property Tax County into `public/data/county-property-tax.json`. The download host may block some networks. If automatic download returns HTTP 403, download the County data CSV from https://propertytaxcounty.com/data/ in your browser, save it in the project (for example `data/county-property-tax.csv`), then run:

```bash
# Windows PowerShell
$env:COUNTY_TAX_CSV_FILE='./data/county-property-tax.csv'; npm run data:refresh

# macOS / Linux
COUNTY_TAX_CSV_FILE=./data/county-property-tax.csv npm run data:refresh
```

To use another compatible CSV host, set `COUNTY_TAX_CSV_URL`. The dataset requires attribution: link to https://propertytaxcounty.com/data/. No Census API key or runtime backend is required. See `SEO-AND-TAX-DATA.md` for methodology and limitations.


## Trust and contact pages

This version includes static pages at `/privacy-policy/`, `/about/`, and `/contact/`.
The footer links to all three pages, and all three are included in `sitemap.xml`.

Before production launch:

1. Set `NEXT_PUBLIC_SITE_URL` to the real canonical website origin.
2. Set `NEXT_PUBLIC_CONTACT_EMAIL` to a monitored mailbox (see `.env.example`).
3. Review the Privacy Policy against the services actually enabled on the site. In particular, only describe analytics, AdSense, cookies, and consent tools that are actually configured.
4. If serving visitors in the EEA, UK, or Switzerland with Google ads, configure an appropriate Google-certified CMP where required. A policy page alone does not collect consent.
5. Have the privacy notice reviewed for the jurisdictions and advertising setup relevant to the site. This template is informational and is not legal advice.


## SEO calculator cluster — V1.2

This version adds four focused, statically generated calculator landing pages that reuse the shared mortgage calculation engine:

- `/mortgage-calculator-with-taxes-and-insurance/` — PITI and broader monthly housing cost estimate.
- `/mortgage-calculator-extra-payments/` — recurring and one-time extra principal, estimated payoff, and interest savings.
- `/mortgage-amortization-calculator/` — monthly amortization schedule, annual summary, CSV export, and print.
- `/mortgage-calculator-with-pmi/` — manual PMI input and itemized monthly housing cost.

Each page has a dedicated title, description, canonical URL, Open Graph metadata, original explanatory copy, FAQ content, WebPage/Breadcrumb/FAQ structured data, and contextual links to the other calculator pages. The homepage, global navigation, footer, and sitemap link to the new pages.

### V1.2 calculation notes

- All four landing pages share the existing client-side calculator; they do not create separate calculation engines.
- PMI remains a manual monthly input. Automatic PMI pricing or cancellation is not modeled.
- The extra-payment model applies the one-time extra principal amount with the first modeled payment. Actual servicer posting and allocation may differ.
- Property-tax county values are statistical estimates based on the published dataset and are not parcel-specific tax bills or official county tax rates.
- Biweekly payments and home affordability are intentionally not included in this release; they require separate calculation models.

Before launch, set `NEXT_PUBLIC_SITE_URL` to the actual domain, set a monitored `NEXT_PUBLIC_CONTACT_EMAIL`, verify the tax data and privacy disclosures, and submit the generated sitemap in Google Search Console.


## Deploy to GitHub Pages (custom domain)

This project is configured for GitHub Pages static hosting at **https://homeloancalculatorpro.com**. It uses Next.js static export (`output: "export"`) and GitHub Actions. No Node.js server is required after deployment.

### 1. Push the project to GitHub

Create a repository (for example `homeloancalculatorpro`), place the contents of this project at the repository root, and push the `main` branch. Keep `package-lock.json` committed so `npm ci` can install reproducible dependencies.

### 2. Enable GitHub Pages

In the repository, open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions** as the source. The workflow at `.github/workflows/deploy.yml` builds the site and deploys the `out/` directory whenever `main` is updated.

### 3. Configure the custom domain

In **Settings → Pages → Custom domain**, enter `homeloancalculatorpro.com`. For a GitHub Actions deployment, GitHub stores the custom domain in repository Pages settings; a `CNAME` file is not required. At your domain registrar's DNS panel, configure these records:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-GITHUB-USERNAME.github.io |

Replace `YOUR-GITHUB-USERNAME` with the account or organization that owns the Pages site. Remove conflicting A/AAAA/CNAME records for the same host. DNS changes can take time to propagate. Once GitHub verifies the domain and provisions the certificate, enable **Enforce HTTPS** in Settings → Pages.

### 4. SEO and static-export notes

- The canonical site origin defaults to `https://homeloancalculatorpro.com`; the workflow also sets `NEXT_PUBLIC_SITE_URL` during build.
- Sitemap and robots files are generated as `/sitemap.xml` and `/robots.txt`.
- State pages are statically generated using `generateStaticParams()`.
- `public/.nojekyll` ensures underscore-prefixed Next.js asset paths are not ignored by Jekyll.
- The custom domain is configured in **Settings → Pages**; GitHub Actions publishing does not require a `CNAME` file.
- County tax data is already included in `public/data/county-property-tax.json`; the build script reuses this file rather than downloading it again unless a forced refresh is requested.

### 5. Local production build

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://homeloancalculatorpro.com npm run build
```

On Windows PowerShell, set the variable with `$env:NEXT_PUBLIC_SITE_URL="https://homeloancalculatorpro.com"` before running `npm run build`. The exported site should be in `out/`.
