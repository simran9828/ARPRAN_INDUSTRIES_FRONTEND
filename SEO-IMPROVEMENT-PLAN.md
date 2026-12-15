# ARPRAN Industries — SEO Improvement Plan

**Prepared:** 15 December 2026  
**Baseline supplied by owner:** 17 clicks, 246 impressions, 6.9% CTR, average position 25.9  
**Scope:** Source-aware opportunity review using `SEO-AUDIT.md`, `SEO-GSC-OPPORTUNITIES.md`, existing route/content data and the supplied site totals.  
**Implementation status:** No website content, title, description, route, canonical, sitemap or robots changes made. The supplied metrics are aggregate only and do not support page/query-specific changes.

## 1. Baseline interpretation

The supplied CTR is consistent with the totals: 17 ÷ 246 = 6.91%, which rounds to 6.9%. The 25.9 average position indicates the site-level reported average is around the lower part of page 3, but it does **not** establish that any individual query or URL ranks at position 25.9. GSC average position aggregates impressions across results; it cannot identify a page to optimize by itself.

No date range, previous-period totals, search type, country, device, query rows or page rows were supplied. Therefore clicks/impressions trend, low-CTR queries, positions 20–30, page declines, cannibalization, and page-level CTR remain unknown. No keyword performance figures are inferred from product copy or source metadata.

## 2. Existing work excluded

The plan does not redo work recorded in the prior reports: route-aware metadata/canonicals, homepage metadata, product catalog metadata for 212 products/9 collections, category metadata, robots/sitemap rules, breadcrumb markup, known redirects, or the sitemap’s market-content quality gate. The project has source code and tests for these. As noted in the prior reports, source presence does not prove that the corresponding candidate is deployed or that Google currently indexes it as intended.

The domain mismatch remains a separate blocker: this repo configures `arpranindustries.com`, while the original request names `arpran.com`. Do not adjust host, canonical, or sitemap settings until the verified GSC property and live canonical/redirect chain agree.

## 3. Evidence-based page opportunities

The following are **content/architecture opportunities visible in the existing source audit**, not confirmed explanations for the aggregate GSC position. Current clicks, impressions, CTR and position for every URL below are unknown.

| Priority | URL(s) | Current GSC performance | Source evidence / issue | Recommended change | Expected benefit |
|---|---|---|---|---|---|
| P1, conditional on GSC | `/products/rough-blocks` | Not supplied | Prior source audit reports the page H1 is specific to rough blocks, while hero and explanatory copy reuse broader natural-stone supplier language. | If GSC shows rough-block/block-supplier queries or this URL has impressions at positions 16–30, rewrite only the relevant sections around verified block dimensions/grades, sourcing, packing, processing buyer fit and quotation details. Confirm operational facts with the business first. | Better match for rough-block buyer intent; may improve relevance and clicks if matching searches already generate impressions. |
| P1, structural | `/products` and product category routes | Not supplied | Existing catalog items use modal UI rather than stable product detail URLs, per prior audit. Individual product queries have no dedicated landing URL in this source architecture. | Use GSC to identify named stone varieties with impression demand. Create stable detail URLs only for priority products where unique, verified specs/images/availability content exists; preserve catalog/modal behavior and current URLs. | Gives relevant named-product searches a focused landing page and shareable URL. |
| P2, structural | `/blog` and article detail | Not supplied | Existing blog articles open in modal state; there are no article-specific canonical URLs/schema, per prior audit. | Use query/page export to identify informational terms with impressions. For the best-supported guides, add durable article routes with substantive original guidance, author/date and contextual links; retain archive/modal as appropriate. | Can capture relevant informational searches and direct readers to matching commercial categories. |
| P2, conditional | `/products/landscaping-and-furniture` and `/products/sandstone-series` | Not supplied | Prior audit notes a broad landscaping/furniture category and possible overlap with sandstone paving intent. Actual overlap is unconfirmed. | Check query-by-page rows for the same paving/cobbles/furniture terms appearing across these URLs. Keep distinct intents if query sets differ; clarify one preferred landing page only where GSC shows repeated overlap and the content supports it. | Reduces ambiguity in landing-page targeting if cannibalization is evidenced. |
| P2, conditional | `/`, `/products`, `/international-exports`, `/products/{category}` | Not supplied | Existing architecture spans supplier overview, catalog, export hub and material categories. Prior audit flags possible broad-topic overlap, but no query evidence exists. | Build a query-to-page map from GSC and assign broad supplier/export terms to the homepage, catalog browsing to `/products`, destination intent to the export hub, and material/application intent to relevant category pages—only where actual query rows support it. | Clearer query-to-page ownership and better intent matching. |

These are not assertions that any listed URL currently ranks between 20 and 30. There is no evidence to name an exact query or claim an opportunity to reach page one or two.

## 4. Title and description decisions

**No title or meta description change is justified by the supplied totals.** The homepage and catalog metadata have already been deliberately updated and are covered by existing SEO tests. CTR of 6.9% over 246 impressions is a site aggregate; it does not identify a snippet problem on any URL. Title rewrites without page/query/SERP evidence risk undoing completed work.

After query/page export is available, consider a title/description test only for a URL/query cluster with meaningful impressions, a relevant search intent, and CTR below an appropriate comparison for its position/device/country. Inspect the actual search result and competing result types before choosing copy. Keep the title accurate and descriptions unique; Google may generate its own snippets.

## 5. Internal linking opportunities

No link edits were made because target query clusters and priority destinations are unknown. Source-grounded opportunities to evaluate after GSC mapping:

1. **Commercial category ↔ relevant guide:** From a substantive stone-finish or material guide, link with descriptive anchor text to the matching category page; add a reciprocal guide link from the category only where useful to buyers.
2. **Catalog → stable priority product pages:** If GSC supports named-variety demand and detail routes are created, make product cards crawlable anchors while keeping quick-view modals as a supplementary control.
3. **Export hub → genuinely useful destination pages:** Keep the existing gate; link only to destinations with validated, unique buyer information, live status and canonical behavior.
4. **Breadcrumb/contextual category links:** Product-category breadcrumbs and core navigation already exist in source; do not duplicate them. Add contextual links only when they help users move between distinct related intents.

## 6. Technical SEO status without repeating prior fixes

- **Present in source / previously addressed:** metadata and canonical helpers, route-specific initial SEO generation in current `vite.config.js`, robots and sitemap files, category breadcrumb schema, route rules, and test coverage. Do not reimplement these.
- **Still needs production verification:** deployment state and generated HTML for representative routes; live canonical and redirect chain across both domains; GSC URL Inspection canonical/indexing; actual response status for unknown and legacy URLs; sitemap availability; field CWV/mobile results; rendered internal links and schema validity. The runbook reports that deployment was prepared and describes a prior live observation, not that the candidate is deployed now.
- **No new source defect established by the supplied metrics.** These aggregate totals cannot diagnose crawl/indexing, performance or structured-data issues.

## 7. Prioritized next actions

| Order | Action | Required evidence | Success measure |
|---|---|---|---|
| 1 | Confirm the GSC property and canonical host (`arpran.com` vs `arpranindustries.com`). | GSC property type/name, read-only redirect chain, canonical response and Google-selected canonical. | One verified property/host interpretation for the analysis; no domain configuration change until confirmed. |
| 2 | Export query and page performance for the latest 3 complete months and preceding 3 complete months. | Same search type, country/device filters, clicks, impressions, CTR, position; include query+page rows. | Identify actual high-impression low-CTR rows, position 5–30 opportunities and page click declines. |
| 3 | Build the query-to-page map and cannibalization review. | Query/page combinations for both periods. | Each relevant query cluster mapped to its best intent-matched existing URL, with overlap confirmed rather than assumed. |
| 4 | Prioritize a small set of pages for content edits. | GSC evidence plus factual product/export information. | Track impressions, clicks, CTR and position by query and landing page against the same baseline window after recrawl. |
| 5 | Validate production technical state. | Live crawl, URL Inspection, PageSpeed/CrUX where available. | Record actual status/canonical/indexability and field CWV; remediate only new confirmed issues. |

## 8. Metrics to track

| Metric | Baseline | Reporting note |
|---|---:|---|
| Organic clicks | 17 | Supplied site-level total; date range/filter not supplied. |
| Impressions | 246 | Supplied site-level total; date range/filter not supplied. |
| CTR | 6.9% | Supplied site-level total; consistent with 17/246 after rounding. |
| Average position | 25.9 | Supplied site-level aggregate; not a per-query or per-page position. |

Once the baseline date range and filters are confirmed, compare like-for-like windows. Also track query/page-level clicks, impressions, CTR and position; branded vs non-branded where available; indexed canonical URLs; and CWV field status. The goal is measurable improvement after Google recrawls and reassesses the pages; rankings and traffic are not guaranteed.

## 9. Changes made in this task

Created this plan only. No site files were changed because the supplied site-level totals do not identify an exact page, query, snippet or internal-link target. Page-specific implementation should follow receipt of GSC query/page exports and production-domain confirmation.
