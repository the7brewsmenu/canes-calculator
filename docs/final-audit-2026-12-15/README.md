# Cane’s Nutrition Calculator | 15 December 2026

## Release assessment

The local production build passed the checks below. The [public site](https://canesnutritioncalculator.us/) still serves an earlier release. No deployment was made.

**Highest priority before indexing the new guides** — publish the tested build and verify that combo comparison, high-protein orders, drink calories and sauce nutrition return 200 on the public domain. These paths currently return 404 and are absent from the live sitemap. All 14 URLs actually listed in the live sitemap returned 200 without a detected noindex directive. Public robots.txt and sitemap.xml responded successfully and the www homepage redirected to the non-www domain. See the [public URL snapshot](live.csv).

## Findings and fixes

| Area | Finding | Change and verification |
|---|---|---|
| Calculator accuracy | Selecting one drink could hide the outstanding drink for a second combo. | Track the remaining drink sizes independently. Tested a Box and Caniac combination with 22 and 32 oz drinks. Disable the add option when the serving cap of 12 is reached. |
| Search and sharing | Allergen, gluten-free and menu prices pages lacked correct page-specific social metadata. | Updated Open Graph and Twitter metadata. Checked rendered OG URLs and image presence. Added WebSite structured data beside WebApplication on the homepage. |
| Crawlability | The first checker treated equivalent root URLs with and without a final slash as distinct. | Normalized the checker. Two homepage alerts in the baseline were false positives. All 18 local sitemap routes returned 200 with a unique title, description and matching canonical, one H1 and no detected noindex. |
| Internal links | Visitors following missing URLs needed a route back into the site. | Added a custom 404 with recovery links and verified HTTP 404 and noindex. Checked 456 distinct source-page and destination pairs including fragment targets. Zero broken targets, duplicate IDs or orphan pages detected. |
| Mobile and keyboard | Long navigation lists and repeated headers made content harder to reach. | Added a keyboard skip link, consistent main targets and reduced-motion scrolling support. Tested keyboard focus. No missing image alt attributes or unnamed links detected by the crawler. |
| Visual stability | Desktop combo guide navigation wrapped during font loading and moved the article. | Stabilized the navigation with a three-column grid and optimized local font loading. Initial desktop shift fell from 0.2785 to 0.0003 on this page. |
| Transfer cost | Speculative route loading and a separate handwriting font added initial requests. | Reduced prefetching for secondary links, used local Geist and Barlow Condensed with font metrics and removed the extra hint font. Some destination pages will now start loading on click. |

## Content verification

- Compared 117 records against the [August 2026 US nutrition and allergen PDF](https://raisingcanes.cdn.prismic.io/raisingcanes/IxTKraMRo_HyNWx2_Allergen%26NutritionalInformation_ALL_DIGITAL_8.26.pdf) linked from [Raising Cane’s](https://www.raisingcanes.com/allergens/). The comparison matched serving records and checked ten nutrient fields and the allergen code per record. **1,287 fields compared, zero discrepancies.** See [source fingerprint and result](nutrition.txt) and [comparison script](../../scripts/check-nutrition.py).
- Used the [official menu](https://www.raisingcanes.com/menu/) for menu context. The [price reference](https://dineprice.com/raising-canes/) is a dated three-store sample from November 6, 2026. Confirm local prices at checkout. Location-specific hours and payment acceptance can also vary.
- These checks cover the underlying data and selected editorial claims. They do not certify every sentence, legal compliance, actual portion sizes or allergen safety. Refresh the comparison when the official guide changes.

## Speed and responsive testing

Local production server, headless Edge, fresh browser contexts, no network or CPU throttling. The crawler measured initial loads at 390 and 1440 CSS pixels. It checked page and selected element overflow at 320, 375, 390, 430, 768, 820, 912, 1024 and 1440 pixels. All 162 page-width combinations passed. This is browser emulation with limited interaction coverage.

| Homepage measurement | Before | After |
|---|---:|---:|
| Mobile requests | 28 | 25 |
| Desktop requests | 59 | 25 |
| Mobile transfer, KiB | 467 | 460 |
| Desktop transfer, KiB | 618 | 460 |
| Mobile LCP, ms | 1,084 | 2,216 |
| Desktop LCP, ms | 628 | 1,240 |

The first post-change homepage LCP was slower despite the smaller transfer. Three further fresh-context runs produced mobile LCPs of 1,156, 296 and 480 ms and desktop LCPs of 600, 348 and 436 ms. Medians were **480 ms mobile and 436 ms desktop**. Combo guide medians were 196 and 312 ms. The variation prevents a reliable claim of faster paint. Transfer and request counts improved in the measured window.

## Per-page results

All rows returned 200 locally. Live status is from the separate public check. Inbound counts other local pages linking to this route, including shared navigation. Paired values are mobile / desktop. Shift sums initial layout shifts without recent input through 850 ms after fonts were ready. It is a diagnostic, not field CLS.

| Path | Live HTTP | Inbound | LCP ms | Shift | KiB | Requests |
|---|---:|---:|---:|---:|---:|---:|
| / | 200 | 17 | 2216 / 1240 | 0 / 0.0004 | 460 / 460 | 25 / 25 |
| /about-us | 200 | 17 | 436 / 280 | 0 / 0 | 298 / 298 | 28 / 28 |
| /allergen-menu | 200 | 17 | 432 / 516 | 0 / 0 | 368 / 368 | 25 / 25 |
| /blog | 200 | 17 | 376 / 296 | 0 / 0.0006 | 363 / 417 | 18 / 22 |
| /calories-in-raising-canes-chicken-fingers | 200 | 6 | 376 / 560 | 0 / 0.0004 | 234 / 274 | 13 / 16 |
| /combo-comparison | 404 | 17 | 332 / 848 | 0 / 0.0003 | 274 / 321 | 22 / 26 |
| /contact-us | 200 | 17 | 392 / 412 | 0 / 0 | 235 / 235 | 15 / 15 |
| /disclaimer | 200 | 17 | 220 / 208 | 0 / 0 | 234 / 234 | 14 / 14 |
| /does-canes-take-apple-pay | 200 | 3 | 272 / 672 | 0 / 0.0022 | 232 / 348 | 13 / 16 |
| /does-raising-canes-have-macaroni-and-cheese | 200 | 6 | 396 / 472 | 0 / 0.001 | 232 / 316 | 13 / 25 |
| /gluten-free-menu | 200 | 17 | 364 / 372 | 0 / 0 | 404 / 404 | 23 / 23 |
| /high-protein-orders | 404 | 4 | 208 / 312 | 0 / 0.0108 | 233 / 324 | 13 / 26 |
| /is-raising-canes-open-on-sundays | 200 | 3 | 224 / 292 | 0 / 0.0019 | 232 / 354 | 13 / 16 |
| /privacy-policy | 200 | 17 | 188 / 188 | 0 / 0 | 275 / 275 | 22 / 22 |
| /raising-canes-drink-calories | 404 | 7 | 188 / 312 | 0 / 0.0073 | 279 / 318 | 30 / 33 |
| /raising-canes-menu | 200 | 17 | 312 / 292 | 0 / 0 | 374 / 387 | 19 / 20 |
| /raising-canes-sauce-nutrition | 404 | 9 | 192 / 308 | 0 / 0.0144 | 274 / 311 | 23 / 27 |
| /terms-and-conditions | 200 | 17 | 168 / 244 | 0 / 0 | 234 / 250 | 14 / 23 |

## Evidence and follow-up

- Production build, 34 Playwright tests, ESLint, TypeScript and git diff whitespace checks passed. [Regression tests](../../tests/audit.spec.ts) cover mixed drinks, keyboard navigation and missing pages.
- [Baseline](before.json), [final crawl](after.json), [repeat measurements](repeat.json) and [crawler](../../scripts/audit.mjs). Run node scripts/audit.mjs with BROWSER_CHANNEL set to msedge against localhost port 3198, then append repeat for three fresh runs of the two key pages.
- The crawler checks internal paths and fragments, ignoring query variants. It parses JSON-LD and records types. It does not validate rich result eligibility, editorial quality of alt text or every interaction on physical devices.
- After deployment, repeat the public status checks, inspect canonical selection and sitemap processing in Search Console, then check [field Core Web Vitals](https://web.dev/articles/vitals) on mobile and desktop. No Search Console data, field INP, real-user performance or ranking change was measured here.
