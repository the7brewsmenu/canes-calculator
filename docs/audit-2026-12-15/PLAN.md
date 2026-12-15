# Upgrade plan | Cane’s Nutrition Calculator
15 December 2026 · [Evidence and competitor analysis](README.md)

## Decision and sequence

Keep Next.js, the domain, all existing paths and working share links. Prioritize reliable nutrition answers and the first phone screen. Pause unrelated article expansion while improving the pages that support the calculator. The dates below are suggested work windows for a small team. Release each phase when its checks pass.

| Phase | Deliverable | Verification |
|---|---|---|
| Baseline · day 1 | Export Search Console performance by query, page, country and device for 90 days and the preceding 90. Save indexing, sitemap and Core Web Vitals reports. Inspect the home, chicken guide, allergy guides and a shared URL. Check manual actions and referring sites. | Record Google-selected canonicals, rendered table visibility, latest crawl and excluded URLs. Annotate each release. Do not delay factual fixes for missing analytics. |
| Accuracy · days 1–3 | Review [95 differences](nutrition-differences.csv), reconcile any additional menu items, rewrite affected claims, remove editorial instructions and dummy contact UI. Fix negative quantities, search and shared-oil notes. | Reviewed source version, per-item tests, no stale values in FAQs, metadata or PDFs. Verify the correction channel. Test “wheat”, “sesame”, empty search, negative, fractional, oversized and repeated quantities. |
| Core design · week 1–2 | Build the responsive homepage and new result summary. Render the reference table on the server. Resize icons. | At 360 × 800 and 390 × 844, show search and at least one complete meal action before scrolling. At 1440 × 900 show choices and summary. No clipped text or hidden focused elements. |
| Editorial and SEO · weeks 2–3 | Implement the route map below. Add verifiable sources, dates, contextual links and matching metadata. | Re-crawl the 14 routes. Confirm 200, correct canonical, one H1, valid internal links, accurate schema and visible source notes. Check PDF links and anchor navigation. |
| Differentiation · weeks 3–4 | Add side-by-side comparison, shareable changes, and one evidence-backed guide selected by query data. | Test published combos and customized examples independently. Confirm URLs reload identically. Check that new content answers a distinct query and links directly to the relevant order. |
| Follow-up · days 28, 56 and 90 after release | Review query groups, page performance, calculator use and feedback. | Compare equivalent weekday windows by US mobile and desktop. Report absolute counts and rates. Split new URLs from existing ones and note seasonality. |

## Design brief

**Mobile order of content**

1. One compact header with a legible independent brand and a Menu button. Place the independence disclosure close to the brand. Keep navigation keyboard accessible.
2. H1 “Raising Cane’s Nutrition Calculator”. One line of copy, “Pick a meal, add a drink and see calories, protein and sodium.” Show the verified source edition as a small text link.
3. Start with Box Combo, 3 Finger Combo, Caniac and Build your own. Include portions and drink status. Offer search and compact category controls in the same first screen.
4. On selection, reveal a summary bar with calories, protein and “View meal”. Expand to quantities, drink size, changes, reset and share. Include a no-drink choice. Keep the source and allergy note within reach.
5. Follow with a searchable nutrition table, short comparison examples, calculation method, relevant guides, then a small set of genuine questions.

**Desktop** uses a single navigation row, a wide picker on the left and a sticky order summary on the right. Remove the duplicate totals banner. Use the same order state across breakpoints. Keep the warm neutral canvas, charcoal type and red action color. Replace the crowded badge and box treatment with typographic hierarchy, thin dividers, tabular numerals, clear units and consistent 8 px spacing. Prefer a distinct independent wordmark. Reserve photography for content where it conveys useful information.

**Example interaction** — A visitor opens Box Combo, adds a regular sweet tea, then changes to unsweet tea. Show both drinks’ portions, the change in calories and sugar, and the resulting totals. For a side swap with an unverified portion, show a separately labeled standalone-serving estimate or explain why an exact total is unavailable. Do not silently turn a published meal into an estimate.

## Route and keyword map

| Existing path | Main search need | Specific change |
|---|---|---|
| / | Raising Cane’s nutrition calculator, macros | Own calculator intent and keep the full reference table at /#table. Proposed title “Raising Cane’s Nutrition Calculator – Calories & Macros”. Description “Build a Raising Cane’s order, compare drinks and sides, and check calories, protein, carbs, fat and sodium with serving sizes and sources.” |
| /allergen-menu | Item and allergen lookup | Put a plain-language matrix first. Separate ingredient flags and shared oil, explain every symbol, show official source and date, link to fryer guidance. |
| /gluten-free-menu | Gluten and fryer questions | Lead with the official kitchen statement, distinguish published items and unverified modifications, remove drafting advice and repeated questions. Link to the allergen matrix. |
| /raising-canes-menu | Menu prices and combo contents | Use “Raising Cane’s Menu Prices and Combo Calories”. Label store, channel and date by each sampled price. Provide local ordering link and a Calculate action per combo. |
| /blog | Browse nutrition and ordering guides | Rename visible heading to “Nutrition & Ordering Guides”. Put nutrition first and secondary ordering articles in their own section. Retain the URL. |
| /calories-in-raising-canes-chicken-fingers | Calories and protein per finger | Generate one through six finger portions from verified data. Separate individual servings, combos and add-ons. Add prefilled meal links, source, review date and breadcrumb. |
| /does-canes-take-apple-pay | Payment acceptance | Keep a short answer with official evidence where available. Distinguish app and counter. Cross-link only from ordering content. |
| /is-raising-canes-open-on-sundays | Local Sunday hours | Prioritize the official locator and holiday caveat. Avoid unsupported national schedules. Link from ordering guides. |
| /does-raising-canes-have-macaroni-and-cheese | Side availability | Answer directly, date the menu check and show actual available side comparisons. Link to the sides section. |
| /about-us | Editorial accountability | Explain ownership, source selection, update schedule, limitations and correction history. Name only real contributors with verifiable roles. |
| /contact-us | Report a correction | Verify the mailbox and remove the demo form. Ask for item, source and observed mismatch. Avoid collecting sensitive health details. |
| /privacy-policy | Data handling | Remove drafting notes. Describe what shared URLs, storage and any analytics actually record before enabling tracking. |
| /disclaimer | Estimates and affiliation | Clarify published versus estimated totals and cross-contact uncertainty. Link back to the method and official source. |
| /terms-and-conditions | Site use | Remove placeholder instructions and align ownership and contact information with the other pages. |

### Content backlog after repairs

| Query group | First useful deliverable | Decision before creating a new URL |
|---|---|---|
| Box Combo calories, no slaw, extra toast | An interactive comparison with explicit assumptions, base meal and beverage options | Start in the builder. Create a dedicated Box guide only for substantial distinct content and demonstrated demand. |
| Caniac vs Box vs 3 Finger | One comparison table with calories, protein, sodium and portion notes | Keep related comparisons together. Avoid a separate thin page for every permutation. |
| High protein orders | Explain grams per 100 kcal with actual examples and an Add button | Publish if users search for comparisons beyond the existing chicken guide. |
| Sauce, tea and lemonade | Show per-serving and size differences, including sugar and sodium | Start with a table section. Expand only if it provides independent value. |

Use common source records for numbers in the calculator, articles, FAQs, download links and metadata. Each record should include source edition, serving, units, geography and last verification. Review monthly and when the official guide changes. Keep archived editions explicit. Provide a public change log and original comparison tables that food writers can cite. Review relevant referring pages before outreach. Avoid mass link campaigns and generic restaurant posts. [Google’s people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## Technical release checklist

- In `src/data/menu.ts`, store source information and distinguish published, bounded and estimated values. Test all 117 existing records against reviewed fixtures. Centralize article and menu numbers. Avoid rounding until display.
- In `src/components/NutritionCalculator.tsx`, validate URL state, preserve valid old links, map normalized allergen names to explicit flags, show asterisk notes, separate drink selection and provide keyboard-accessible details. Test quantity changes, clear, reload and browser navigation.
- In `src/app/page.tsx`, keep a meaningful HTML table outside the client boundary. Verify that “Chicken Finger”, serving, nutrient cells and #table are present with JavaScript disabled. Check the canonical on parameter variants. Do not publish unlimited cart combinations as pages.
- In `SiteChrome.tsx` and `layout.tsx`, simplify navigation and replace duplicate logo downloads with correctly sized icons. Target under 50 KB combined for initial brand graphics. Test on a throttled mobile connection, including the ready-to-use controls.
- Check 360, 390, 768 and 1440 px, 200% zoom, keyboard-only use and screen-reader labels. Run lint, TypeScript, production build, browser tests and structured-data validation. Compare crawl.csv before and after. Keep the prior deployment available for rollback.
- After release inspect a representative URL from each changed template in Search Console. Confirm sitemap processing and update lastmod only for substantive changes. Keep the current URLs unless an evidenced consolidation calls for a direct permanent redirect.

## Scorecard and decisions

| Measure | Interpretation and response |
|---|---|
| Indexed pages and chosen canonicals | Missing core URLs take priority. Check rendered HTML, duplication, canonical selection and discovery before writing more pages. |
| US impressions, clicks, CTR and average position by query and landing page | Low impressions need demand and eligibility checks. For queries in positions 4–15, improve the relevant answer and links. Where position is stable but CTR trails comparable queries, test title and snippet changes. |
| Calculator starts per landing session, completed orders, comparisons and shares | Define a start as the first add or preset load, completion as opening the nonempty result. Track aggregate actions only after privacy review. Exclude full meal URLs and allergen searches. Compare mobile with desktop. |
| Accuracy and reliability | Require zero unexplained source mismatches and zero duplicate icon downloads. Log corrections and date of verification. |
| Field experience | Aim for 75th-percentile LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 per device class. Where field data is sparse, report lab results separately. [Web Vitals definitions](https://web.dev/articles/vitals) |

Use the first complete measurement window to set traffic targets. A simultaneous redesign and content refresh makes attribution difficult. Record release dates by template and keep an unchanged comparison group where practical. No position or traffic gain is guaranteed.
