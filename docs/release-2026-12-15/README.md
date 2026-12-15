# Cane’s Calc | Local release review

15 December 2026 · Changes prepared against main at 36a2a37

[Desktop](desktop.jpg) · [Phone](mobile.jpg) · [Meal comparison](comparison.jpg) · [Guide](guide.jpg) · [Initial audit](../audit-2026-12-15/README.md)

## What changed

- 14 original routes retained. The four new guides cover combo comparisons, drinks by size, sauce portions and protein per 100 calories. The sitemap now contains 18 public pages.
- The calculator checks 117 published records. Extra-toast estimates are calculated separately and are never presented as additional published records. [95 reviewed differences](../audit-2026-12-15/nutrition-differences.csv) are covered by regression tests.
- A visitor can add a meal, use Compare to keep a baseline, change a side or add a drink, and see nutrient differences. A shared link contains the current item IDs and quantities. Baselines stay in memory.
- The initial HTML includes the nutrition table and a preview of the builder. Full interaction needs JavaScript. The food graphics use an original Three.js scene. A compressed poster appears first, with the WebGL renderer requested on interaction. Reduced motion uses discrete turns. The illustration does not represent an exact serving.
- The three old PDFs redirect to the current restaurant resources. The previous 1.15 MB logo and icon files have been replaced with small graphics. Fonts are bundled locally.
- Browser checks cover desktop and mobile, query validation, nutrient edits, serving controls, filters, all published routes, internal anchors, metadata, the 3D viewer, the no-JavaScript nutrition table, legacy PDF redirects and a simulated clipboard.

## Editorial decisions

Use the [August nutrition publication](https://raisingcanes.cdn.prismic.io/raisingcanes/IxTKraMRo_HyNWx2_Allergen%26NutritionalInformation_ALL_DIGITAL_8.26.pdf) for calculator nutrients. Check for a new edition at the [official allergen page](https://www.raisingcanes.com/allergens/). The [US ordering menu](https://www.raisingcanes.com/menu/) provides contents and drink-inclusive ranges. Different editions can disagree. Keep their sources visible.

The price examples reflect [three November delivery listings](https://dineprice.com/raising-canes/) in Houston, Dallas and Chicago. No national price or current local cost is guaranteed. Sunday hours use individual store listings. The [payment FAQ](https://www.raisingcanes.com/faq/) does not promise Apple Pay for every location. The contact page uses the existing email address. Inbox ownership and delivery have not been independently verified.

## Reproduce the checks

Use Node 24 and npm with a local Edge installation. In PowerShell, from the project directory:

```powershell
npm.cmd ci
npm.cmd run lint
npm.cmd run build
$env:BROWSER_CHANNEL = 'msedge'
npm.cmd test
```

The Playwright configuration starts a production server at 127.0.0.1 port 3198. When that port already hosts this build, set `$env:LOCAL_SERVER = 'true'` for the test process. For the local performance check, keep that production server running and run `npm.cmd run check:performance`. Regenerate the WebP posters with `npm.cmd run render:meals` after changing the model. Chromium with WebGL is required for rendering.

## Post-release measurement

No code has been published. No private analytics or Search Console account was available. Local tests establish functionality and layout. They cannot establish indexing, rankings, field Core Web Vitals or conversions.

| When | Check | Decision |
|---|---|---|
| Before publication | Save the last 90 days of Search Console clicks, impressions, query groups, devices, page indexing and chosen canonicals. Verify the contact mailbox. | Preserve a baseline for the 14 original URLs. |
| Publication day | Verify HTTPS, homepage and query canonicals, robots, redirects, each added URL and sitemap availability. Inspect rendered content in Search Console. | Address any blocked pages, unintended redirects or missing content before expanding. |
| Day 28 | Check discovery, indexing, US mobile impressions and field performance. | Separate new-guide discovery from changes on old pages. |
| Days 56 and 90 | Compare equivalent windows for queries, landing pages, CTR and average position. | Refine snippets with stable position and low CTR. Improve links or content when relevant queries land on a weaker page. |
| Monthly and after changes | Compare the primary nutrition document, item list, portions, price dates and restaurant policies. | Update source records, reviewed examples, regression fixtures and modification dates together. |

If usage measurement is introduced, keep item-level selections, meal URLs and allergen searches out of analytics events. No visitor tracking has been added.

## Final local verification

Production compilation, TypeScript, lint and 14 Playwright checks passed. Two repeated fresh-context Edge runs used an unthrottled local production server. The measurement window ran to 2.2 seconds after load with no interaction.

| Viewport | First quick add | Search field | Largest paint | Early layout shift sum | Resource transfers excluding HTML |
|---|---:|---:|---:|---:|---:|
| 390 × 844 | 346 px | 487 px | 768–876 ms | 0.00026 | 435 KiB |
| 1440 × 900 | 595 px | 717 px | 480–612 ms | 0.0052–0.0119 | 522 KiB |

On the original production mobile page, the first item Add button started at 1,448 px and search at 1,161 px. The new quick-add control is a different element that serves the same first action. The mobile test suite includes 320, 360, 390 and 430 px and wider checks at 768, 1024 and 1440 px. The brand files now total 10,459 bytes on disk.

These observations exclude field INP and full-session layout shifts. The 3D renderer loads separately when a visitor activates Rotate 3D. The model is decorative and the nutrition data always comes from the item records.
