# Cane’s Nutrition Calculator | Website and search audit
15 December 2026 · [Live site](https://canesnutritioncalculator.us/) · main at 36a2a37

**Fix the reliability of the answers first.** A visitor can see three sandwich calorie figures across the menu, calculator and current nutrition guide. A mobile visitor needs to scroll past two introductions to start. The best investment is a fast, verifiable answer to “What changes when I customize my order?”

[Upgrade plan](PLAN.md) · [14-page crawl](crawl.csv) · [95 nutrition differences](nutrition-differences.csv) · [Mobile screenshot](audit390.jpg) · [Desktop screenshot](audit1440.jpg)

## What the evidence establishes

The live site responds and all sitemap pages are reachable through links. No broad crawl block surfaced. A sampled web search for calculator queries returned the homepage among other calculators. This does not establish Google indexing, position, traffic or a penalty. Poor rankings can mean low impressions, low positions, weak click-through, or demand concentrated on other queries. Each would call for a different response.

I inspected the source, sitemap and live pages in headless Edge, compared phone and desktop home screens, checked the initial HTML and interactive state, and reviewed public competitor pages and query results. The performance tests used this computer’s connection. No private Search Console, analytics, link index, real-user performance or server logs were available. This report makes no estimates of search volume, market share, domain authority or lost revenue.

## 1. Accuracy and reader trust | Immediate

### A dated source changed

The homepage cites May 2026. The [official allergen page](https://www.raisingcanes.com/allergens/) links to the [August 2026 nutrition guide](https://raisingcanes.cdn.prismic.io/raisingcanes/IxTKraMRo_HyNWx2_Allergen%26NutritionalInformation_ALL_DIGITAL_8.26.pdf). I matched all 117 repository entries by normalized name and serving, handling three changed serving labels separately. Comparing the ten nutrition fields, allergen codes and serving labels yielded 95 differences across 17 items, including 10 calorie changes. This is a comparison of existing rows. New items in the official list would need a separate inventory check. The CSV is a review list, not an automatic import.

| Item | Current site | August guide |
|---|---|---|
| Chicken finger | 130 kcal, 13 g protein, 200 mg sodium | 130 kcal, 12 g, 230 mg |
| Fries | 400 kcal | 420 kcal |
| Coleslaw | 100 kcal | 90 kcal |
| Sauce | 590 mg sodium | 570 mg |
| Chicken sandwich | 780 kcal on prices page, 830 in tool | 810 kcal |
| 3 Finger Combo | 1,050 kcal, 48 g protein | 1,050 kcal, 46 g |
| Box Combo | 1,290 kcal, 62 g protein, 2,280 mg sodium | 1,270 kcal, 60 g, 2,360 mg |
| Caniac Combo | 1,840 kcal | 1,810 kcal |

**Official sources also disagree.** The [restaurant menu](https://www.raisingcanes.com/menu/) lists a Box Combo range starting at 1,290 and fries at 400. Use the dated nutrition guide for calculated nutrients. Keep clearly attributed menu ranges separate. Document which drinks, sizes and portions are counted. Avoid treating every historical value as a calculation error.

The chicken finger FAQ at `src/app/calories-in-raising-canes-chicken-fingers/page.tsx:41` adds 390 + 400 + 150 + 190, which equals 1,130, then calls it 1,050. Updating standalone fries to 420 would still leave a mismatch. Preserve published combo totals separately from estimates built with standalone servings. Do not infer a precise combo fry portion or subtract a full standalone serving without evidence.

### Draft instructions are visible in page copy

| Source under src/app | Evidence and action |
|---|---|
| gluten-free-menu/page.tsx lines 267, 290, 355, 420, 444, 479 | References to forum content supplied by the reader and editing advice such as “For SEO wording” and “Do not publish your page”. Rewrite from primary sources and remove the list of near-identical search questions. |
| allergen-menu/page.tsx line 558 | “your content should” addresses the writer. Put the official warning and a practical lookup above explanatory prose. |
| contact-us/page.tsx lines 24 and 83–109 | Instructions to replace an email and a visual form with no submit mechanism. Confirm mailbox ownership, retain a working mail link and remove the dummy form. |
| privacy-policy/page.tsx line 170 and terms-and-conditions/page.tsx line 143 | Unfinished email replacement instructions. Check all policy statements against actual integrations. |

The guide flags possible egg, milk and wheat exposure from shared frying oil. The calculator shows EMW* for fries, but its code legend does not explain that asterisk. Show the full shared-oil note beside the result and distinguish stated ingredients, cross-contact and unknowns. Never infer that a missing label guarantees safety. Use the official guide for claims and clearly identify any anecdotal reports. The homepage and allergen page link to local PDFs, making future updates easy to miss. Link to the official landing page beside each lookup and date any archived download.

## 2. Calculator and design | High priority

| Observed on the live homepage | Impact and action |
|---|---|
| At 390 × 844 the header uses roughly 232 px. The name and strapline truncate. Five shortcut buttons duplicate the menu. The introduction repeats “before ordering”. | Collapse navigation to one row. Give the calculator a short heading, a one-line explanation and immediate choices. |
| Search starts at y=1,161 px and the first Add button at 1,448. The meal panel starts at 1,946. At 1440 × 900 the corresponding search and Add positions are 621 and 735. | Move common meals before the long list. Put totals in a persistent mobile summary after the first selection. Show the builder and summary together on desktop. |
| Calories sort descending by default. Caniac and Posty precede everyday items. A 560 px inner list competes with page scrolling. The mobile table measured about 17,607 px high. | Prioritize Box, 3 Finger, Caniac and individual items. Use category sections, jump links and search. Keep all rows accessible without nested mobile scrolling. |
| Adding a Box Combo produced /?box-combo=1 and persisted after reload. | Preserve existing share links and presets. Show the source, beverage assumption and changes from the original order. |
| Searching “wheat” returned zero Add buttons. Search matches raw codes and item text. | Use explicit allergen names and synonyms. Label whether results include a flagged item. Provide a clear empty state and reset. |
| /?chicken-finger=-1 displayed −130 calories and −13 g protein. | The URL parser accepts signed and partial integers. Apply the same 1–12 bounds as the controls, reject malformed values and test reloads. |
| The source converts less than 1 to 0.5 and less than 5 to 4. | Preserve bounds or label estimated totals and explain the rounding method. |
| Add buttons are 32 px. Some labels are 10–11 px in pale gray. The details overlay lacks explicit dialog semantics and keyboard handling in the component. | Aim for 44 px taps, legible labels, units including mg for sodium, visible focus, Escape, focus return, and announced totals. Verify contrast and keyboard operation before release. |

## 3. Technical search and speed

**Working foundations.** All 14 sitemap URLs returned HTTP 200, had one H1, distinct titles, descriptions, self-canonicals, and no observed noindex directive. No horizontal document overflow at 390 px or missing image alt attributes surfaced. This does not assess alt-text quality. The [robots file](https://canesnutritioncalculator.us/robots.txt) allows crawling and points to the [sitemap](https://canesnutritioncalculator.us/sitemap.xml). The www homepage resolves to the bare domain. A fabricated missing route returned 404. The homepage nutrition download returned 200. The crawl covered HTML routes, not every file or external link.

**Rendering risk.** The initial homepage HTML contains “Loading calculator...” and lacks both Add controls and the #table target. They appear after JavaScript runs. The global Nutrition Table link therefore depends on client rendering. Move a useful table and its anchor outside the search-parameter Suspense boundary. Test direct /#table loads with JS disabled and enabled. Google can render JS, so this is a resilience improvement, not proof of deindexing. [Google JavaScript guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

**Discovery.** Counting links from distinct other pages including navigation, the chicken guide had five, Apple Pay two, Sunday and macaroni one each. No orphaned sitemap page surfaced. Link guides where they help complete an order. Keep shared cart parameters out of the sitemap, preserve a clean homepage canonical and check Google’s chosen canonical in Search Console. The static sitemap uses May 19 and 22 dates. Change dates only for material edits.

**Presentation in search.** Seven pages carry FAQPage markup. Google [retired FAQ rich results](https://developers.google.com/search/updates). Keep useful visible answers. Extra FAQ markup is a low priority. Four articles carry Article markup and three have BreadcrumbList. Make visible authorship, dates, navigation and structured data agree. Do not fabricate reviews. Keep the existing descriptive URLs and avoid title repetition such as “Menu With Prices … Menu & Prices”.

### Mobile lab results

Three fresh browser contexts, 390 × 844, no CPU/network throttling, observed for 2.2 seconds after load without interaction. Rounded measurements follow.

| Metric | Run 1 | Run 2 | Run 3 |
|---|---:|---:|---:|
| First response byte | 239 ms | 258 ms | 240 ms |
| Largest contentful paint | 688 ms | 656 ms | 560 ms |
| Layout shift sum in observation window | 0 | 0 | 0 |

The largest painted element was a paragraph in all three runs. These fast measurements say little about time to first useful action. No field INP or full-session CLS was measured. The browser transferred roughly 1.15 MB **each** for /site-logo.png and /icon.png. Their source files have identical SHA-256 hashes. Generate properly sized icons and consolidate metadata. Check cold-cache requests after release. Some article PNG originals exceed 2 MB, but measure optimized responses before assigning any speed impact to those originals.

## 4. Competitive landscape

I sampled English-language results for calculator and macros, Box Combo substitutions, gluten-free fries and local menu prices. These are competitors for specific queries, not a fixed Google ranking order. Their features demonstrate user expectations. The analysis does not attribute their positions to any one feature.

| Competitor and intent | Evidence | Response for this site |
|---|---|---|
| [Raising Cane’s](https://www.raisingcanes.com/menu/) · official menu | Shows contents, drink sizes, calorie ranges and ordering links. | Give readers the source and explain why a specific order can differ from a published range. |
| [MacroTray](https://macrotray.com/raising-canes) · closest calculator benchmark | Separates official combos from parts, identifies drink inclusion, shows a source edition, supports saved comparisons. | Meet those basics. Improve the comparison with a visible line for each swap, portion caveats and shareable before/after values. |
| [Tray Facts](https://trayfacts.com/raising-canes-nutrition-calculator/) · quick start | Examples load into the tool, with a source link and sortable nutrition table. | Existing presets sit under Your Meal. Promote them above search and deep-link from articles. |
| [TableMacros](https://tablemacros.com/macros/raising-cane-s) · protein comparisons | Explains protein per 100 calories and ranks options by it. | Provide transparent math, serving sizes, sodium and an Add action for each example. |
| [GlutenFree.org](https://glutenfree.org/restaurant-chains/raising-canes/) · fryer questions | Leads with the fryer issue, links evidence to a review date. | Put official cross-contact wording ahead of anecdotes and translate codes into plain English. |
| [Cane’s Menue](https://canesmenue.com/) · national menu | Uses category shortcuts and representative prices with local variation noted. | Retain category jumps and label price context directly beside the price. |
| [DinePrice](https://dineprice.com/raising-canes/) · local prices | Gives a store sample and observation date. | Cite dated store examples with ordering channel or remove unsupported precision. |

**Positioning decision.** Compete on transparent meal changes, especially drink selection and extra sauce. A user should be able to see what changed, how much it changed and how reliable the estimate is. Other tools already offer comparisons. The defensible work is maintaining verified portions, showing uncertainty and keeping the same answer across tool, tables, articles and shared links.

The [implementation plan](PLAN.md) maps each URL to an action and defines how to verify the changes.
