# State tax data and Google indexing checklist

## Property-tax benchmark data
Each of the 50 state pages now displays two 2024 state-level indicators:
- Effective property-tax rate on owner-occupied housing value, from Tax Foundation's analysis of U.S. Census Bureau ACS data.
- Median annual real-estate taxes paid, from the 2024 ACS 5-year estimates, table B25103.

These indicators are context, not a parcel-specific tax bill. The calculator initializes annual property tax as `home price × state effective rate`; the visitor can replace it with the actual bill or a county/municipal estimate. The median paid figure is shown for context and is not used as the calculator's default because it is not scaled to the entered home value.

Sources:
- https://taxfoundation.org/data/all/state/property-taxes-by-state-county/
- https://data.census.gov/table/ACSDT5Y2024.B25103
- https://www.census.gov/data/developers/data-sets/acs-5year.html

For parcel-level accuracy, use the county assessor / county treasurer / municipal tax collector for the exact property. There is no single uniform nationwide property-tax rate. Do not label the state benchmark as a county rate. Recheck data annually and update `lib/states.ts` with a new source year and methodology.

## Production domain
Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin, for example `https://www.yourdomain.com` (no trailing slash). This value is used by metadata base, sitemap, robots, and canonical metadata. Do not leave `example.com` in production.

Optional Google Search Console HTML meta verification token: set `GOOGLE_SITE_VERIFICATION` to the token value. Alternatively verify domain ownership through DNS TXT.

## Google Search Console launch steps
1. Deploy the static export and confirm the production host serves `/`, `/states/`, and all `/states/{slug}/` pages with HTTP 200.
2. Verify the Domain property in Google Search Console using DNS TXT (recommended) or the URL-prefix property with the verification token.
3. Open `https://YOUR_DOMAIN/sitemap.xml` and confirm it contains the homepage, state directory, and all 50 canonical state URLs.
4. Submit `sitemap.xml` in Search Console → Sitemaps.
5. Use URL Inspection on the homepage, `/states/`, and a sample of state pages. Confirm Google can crawl, the page is indexable, and the declared canonical matches the deployed URL. Request indexing for priority pages; submission does not guarantee indexing.
6. Monitor Pages / Indexing, Crawl stats, Core Web Vitals, and Manual actions. Fix `noindex`, blocked resources, duplicate canonical, soft-404, and server errors if reported.
7. Keep meaningful internal links between the homepage, state directory, and each state page. Update sitemap `lastModified` only when page content materially changes.
8. Avoid publishing near-identical thin pages. Add genuinely useful local information and cite the responsible county/state source when adding county-level tax details.

## Structured data
State pages include WebPage, BreadcrumbList, and FAQPage JSON-LD. Structured data helps search engines understand the page; it does not guarantee a rich result or higher ranking. Keep markup consistent with visible page content.

## County property-tax lookup

The calculator now includes a state + county selector. During `npm run dev` or `npm run build`, the `predev` / `prebuild` script downloads the Property Tax County 2020–2024 ACS county CSV and converts it into `public/data/county-property-tax.json`. The deployed site then reads this local static JSON file; visitors do not need a Census API key and the browser does not make a third-party data request.

- Dataset: 3,144 U.S. county-equivalent records (50 states + DC), subject to published ACS availability/censoring.
- Vintage: 2020–2024 ACS 5-year estimates.
- Underlying tables: Census ACS B25103 (median real estate taxes paid) and B25077 (median owner-occupied home value).
- Derived planning ratio: median real estate taxes paid ÷ median home value × 100. This is a ratio of two area medians, not the median of individual property tax rates and not a legally assessed rate.
- Source compilation: Property Tax County, based on public-domain Census ACS data. Reuse requires a link back to https://propertytaxcounty.com/data/.
- Records whose ACS medians are censored or unavailable remain in the lookup when the source provides a row, but no exact ratio is calculated for them. The calculator falls back to the state benchmark only when no county-specific ratio is available.
- `npm run data:refresh` forces a new download. A normal dev/build reuses the existing generated JSON if present.

County-level values are statistical planning benchmarks only. They do not include parcel-level assessed values, local exemptions, special assessments, school-district levies, or reassessment rules. Always verify the current bill with the county assessor/treasurer.


## County dataset download troubleshooting

The county importer uses the downloadable 2020–2024 ACS county CSV published by Property Tax County (CSV includes a source-note line before the column header). Some networks or hosting environments may return HTTP 403 for automated downloads. This is an upstream access restriction, not a mortgage-calculation error. Download the CSV manually from https://propertytaxcounty.com/data/ and set `COUNTY_TAX_CSV_FILE` to its local path before running `npm run data:refresh`. The importer skips the publisher's one-line preamble and reads the CSV header automatically. Include a visible attribution link to Property Tax County when redistributing the dataset.
