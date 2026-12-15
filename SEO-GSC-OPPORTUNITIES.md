# ARPRAN Industries — GSC Opportunities and Domain Verification

**Prepared:** 15 December 2026  
**Requested website:** `https://arpran.com/`  
**Repository-configured production origin:** `https://arpranindustries.com/`  
**Status:** Repository review complete; Search Console analysis blocked until the integration/account is connected. No website configuration was changed.

## 1. Search Console data and property

No authenticated Google Search Console property or performance export was available during this review. The OpenSEO integration lookup failed with a transport connection error, and no OpenSEO data tools were exposed in the session. Therefore the verified property, clicks, impressions, CTR, average position, query/page tables, trend comparison, and date coverage cannot be reported yet.

For the requested comparison, use two equal windows once connected: the most recent 3 complete months available in GSC and the immediately preceding 3 complete months. GSC data is delayed, so use complete dates shown as available by the property. Export both **Queries** and **Pages** with clicks, impressions, CTR and average position, retaining search type and country/device filters consistently. Do not combine query and page exports as if they were additive totals.

| Requested analysis | Current result | Evidence needed |
|---|---|---|
| Verified property | Unconfirmed | OpenSEO/GSC property list and exact property type (Domain or URL-prefix) |
| Latest 3-month metrics | Unavailable | GSC performance totals and query/page exports |
| Previous 3-month comparison | Unavailable | Same dimensions, filters and metric columns for prior window |
| High-impression, low-CTR queries | Not assessed | Query export, positions and device/country context |
| Queries ranking 5–30 | Not assessed | Query export with average position |
| Declining pages/clicks | Not assessed | Page export, period-over-period deltas |
| Cannibalization | Not assessed | Query + page dimensions, identifying queries shown for multiple landing pages |
| New keyword opportunities | Not assessed | Query export including long-tail terms, then validated against landing page intent |

No query, URL or metric has been guessed or inferred from repository keywords.

## 2. Domain identity and production configuration

### Source-confirmed references

The project consistently treats `arpranindustries.com` as the production canonical host:

- `src/utils/seoMetadata.js` sets `PRODUCTION_ORIGIN` to `https://arpranindustries.com`.
- `index.html`, `public/sitemap.xml` and `public/robots.txt` use that same host; the sitemap and robots directive point to `https://arpranindustries.com/sitemap.xml`.
- `vite.config.js` emits route-specific initial metadata/canonicals using `PRODUCTION_ORIGIN`.
- `public/.htaccess` redirects HTTP and `www.arpranindustries.com` requests to `https://arpranindustries.com`. It also normalizes trailing slashes to that host.
- `.cpanel.yml` points the prepared frontend artifact toward the hosting `public_html` directory. `DEPLOYMENT-RUNBOOK.md` explicitly says it is a preparation document and that no production files/hosts were changed by that runbook.

### What remains unverified

The checked-in configuration does not establish domain ownership, current DNS/hosting control, the active production canonical, or the redirect behavior of `arpran.com`. The `.htaccess` rule only describes behavior if that rule is deployed and honored by the active server; the runbook reports a public Nginx edge, where `.htaccess` alone is not proof of an active redirect. Earlier project notes reported live state for `arpranindustries.com`, but the observations are dated 9 December 2026 and do not verify the requested `arpran.com` hostname or current Search Console ownership.

**Conclusion:** Repository intent is `arpranindustries.com`; production canonical/ownership is not independently verified here. Do not change canonical URLs, sitemap host, DNS, redirects or GSC property based on repository intent alone.

### Safe verification sequence

1. In GSC, inspect the exact verified property and whether it is Domain or URL-prefix. Check both hosts if both properties exist; do not add or transfer ownership.
2. Read-only check the redirect chain for HTTP/HTTPS, www/non-www variants of both domains, then inspect final response URL, status, canonical tag, robots directive and sitemap host.
3. Compare Google-selected canonical in URL Inspection for representative home, product category and content URLs against user-declared canonical.
4. Confirm DNS/hosting ownership with the site owner/hosting account before considering host changes. Keep the current configuration until those checks agree.

## 3. Prior work excluded from this opportunity pass

Per `SEO-AUDIT.md` and its 15 December status addendum, this report does not repeat or propose redoing: route-aware metadata/canonicals, the homepage title/description update, category metadata, the 212-product/9-collection catalog metadata, robots/sitemap basics, category breadcrumb markup, known alias handling, or the sitemap gate that excludes localized export routes pending content quality review. Existing tests cover several of these behaviors. Presence in source is not treated as proof of current production deployment.

## 4. Prioritized opportunity plan

No GSC-backed URL/keyword recommendation can be ranked yet. The table below records the next decisions and the evidence gate, instead of inventing “current performance.”

| Priority | Exact URL / keyword | Current GSC performance | Problem / evidence gate | Recommended action | Expected benefit |
|---|---|---|---|---|---|
| P0 | `arpran.com` and `arpranindustries.com` | Not available | Requested host and configured host differ; verified property and live canonical unknown | Confirm GSC property, redirect chain and Google-selected canonical before interpreting page data or editing host configuration | Prevents optimizing against the wrong property or splitting URL signals |
| P1 | URLs surfaced by GSC page export | Not available | Need identify pages with impressions and declining clicks across equal periods | Rank pages by absolute click loss and impression volume; inspect query mix, position, canonical and page intent before proposing edits | Focuses work on actual traffic losses and high-value landing pages |
| P1 | Queries with high impressions and low CTR | Not available | Need position/device/country and displayed landing page; low CTR alone does not prove a title problem | Segment by position and intent; then decide whether title/snippet, SERP competition, or page relevance is the cause | Targets snippet opportunities where CTR can realistically improve |
| P1 | Queries at positions 5–15 | Not available | Need query-to-page rows and impressions/clicks | Map each query cluster to its intended existing landing page; assess content match and internal links before editing | Potential to strengthen pages already near prominent results |
| P2 | Queries at positions 16–30 | Not available | Need meaningful impressions and matching commercial/informational intent | Prioritize only terms with a suitable existing page; identify genuine content gaps rather than adding keywords mechanically | Focuses content effort on reachable, relevant opportunities |
| P2 | Queries shown for multiple URLs | Not available | Cannibalization cannot be concluded from similar page text alone | Compare query/page rows over both periods; check whether pages serve distinct intents before consolidating or retargeting | Clarifies landing-page ownership for overlapping queries |
| P2 | Uncovered query themes | Not available | Opportunity requires actual query evidence and competitor/SERP validation | Derive new terms from GSC long-tail queries first; validate business fit and search intent before creating pages | Adds relevant coverage without thin or duplicate pages |

**Exact URLs and keywords to optimize:** none can be responsibly named until the GSC property and exports are available. Likely site page families (homepage, `/products/` categories, `/blog`, and `/international-exports`) are not recommendations by themselves; assign them only when actual query/page rows support the match.

## 5. What is needed to complete the analysis

The OpenSEO integration was not reachable during this session. Connect/authorize OpenSEO for the Google Search Console account that contains the ARPRAN property, then provide access to the property list and read-only Search Analytics data. If the connector cannot be connected, export GSC Performance data for both periods with query and page dimensions, all four metrics, and the same search type/country/device filters. Once available, this report can be completed with exact property, comparison, prioritized URLs/queries, cannibalization evidence and change recommendations. No site-file change is requested or made in this phase.
