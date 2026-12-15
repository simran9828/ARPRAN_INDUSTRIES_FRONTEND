# ARPRAN Industries SEO Audit

## Status addendum — 15 December 2026

This addendum records a source and project-history review against the audit below. It avoids repeating its completed recommendations. No live Search Console export or authenticated Search Console connection was available in this session, and the web inspection tool could not fetch `https://arpran.com/` or the source-configured `https://arpranindustries.com/robots.txt` and `/sitemap.xml`. Therefore no query, page, CTR, ranking, decline, cannibalization, index coverage, or Core Web Vitals measurements are claimed.

### Work already present in the project

- Route metadata, canonical URL helpers, category-specific titles/descriptions, route robots directives, product-category breadcrumb JSON-LD, robots.txt and a sitemap are already implemented. Their existence was confirmed in `src/components/SEO.jsx`, `src/utils/seoMetadata.js`, `src/utils/seoRouting.js`, `public/robots.txt` and `public/sitemap.xml`.
- The homepage already has a specific static title, description, canonical and social metadata in `index.html`; the current SEO markup tests check these against the runtime homepage CMS record. The homepage metadata backup `seo-backup-2026-12-10-before-home-metadata.json` and test coverage show this was previously changed. Do not reapply the generic homepage title/description recommendation from the original audit.
- Product catalog metadata has already been updated to reference 212 listed products and 9 collections; `tests/seoMarkup.test.js` explicitly guards those values and the absence of older 250+/12-collection copy.
- The sitemap test explicitly requires the configured canonical route set and excludes localized export routes pending quality review. Keep that intentional gate; do not add all configured markets simply because they exist in a data file.
- SEO routing/metadata tests cover known legacy aliases, private/unknown routes, canonical behavior, product category metadata, and breadcrumbs. The deployment runbook identifies a prepared frontend candidate and a separate deployment/verification sequence. That is deployment work, not proof that the candidate is live.

### New status and decisions

1. **Domain identity needs verification before any domain-level edits.** This request names `https://arpran.com/`, while `src/utils/seoMetadata.js`, `public/robots.txt`, the sitemap and deployment runbook use `https://arpranindustries.com/`. Confirm the live redirect chain and the verified GSC property for both hosts before changing canonicals, sitemap hosts, or Search Console property settings.
2. **The source SEO implementation is hydration-dependent on interior routes.** As documented in finding 1 below, the shared SEO component sets route metadata in `useEffect`. The runbook says the prepared candidate is not yet deployed, so source changes alone cannot establish that Google receives the intended production HTML. Resolve this through the already documented deployment/prerender path and verify rendered production output; do not infer a ranking defect from source alone.
3. **Keep the existing export sitemap quality gate.** The current sitemap includes the core canonical routes and nine product categories. A previous audit counted configured market routes, but the current test deliberately excludes translations pending quality checks. Publish only routes whose rendered content, response, canonical and market-specific usefulness have been validated.
4. **The previous audit's GSC-dependent findings remain unconfirmed.** Query-to-page mapping, low-CTR opportunities, positions 5–30, declining pages, cannibalization and last-three-month comparison require GSC data. The previous audit correctly marked these for data verification; no keyword or page has been selected for editing without that evidence.
5. **Live technical checks remain pending.** HTTP status/redirect behavior, production canonicals, indexability, broken links, sitemap reachability, Core Web Vitals, mobile usability and schema validation require live access or field data. The source files are not sufficient to report pass/fail.

### Implementation in this review

No source metadata, content, routes, sitemap or robots rules were changed. This is intentional: the prior report and tests show substantial SEO work already present, while the live host identity, GSC performance data and deployment state cannot be verified here. Changing titles, adding market pages, or editing canonical/sitemap targets now could repeat successful work or send signals to the wrong domain. The only file change for this review is this status addendum.

### Next actions, in evidence-first order

1. Connect OpenSEO/Search Console or provide a 3-month and previous-period GSC export with query and page dimensions. Build the requested priority lists from actual clicks, impressions, CTR and average position.
2. Confirm whether `arpran.com` redirects to `arpranindustries.com`, which host is canonical, and which GSC property is verified.
3. Compare the deployment runbook candidate with the live production HTML and response behavior; deploy only through the existing backup and verification procedure.
4. After GSC and live crawl evidence is available, choose specific page/content edits, validate export landing page quality, then measure the same GSC windows after recrawl.

Expected impact is not quantifiable from repository evidence. No ranking, click or CTR improvement is guaranteed. Track total and non-brand clicks, impressions, CTR and position in GSC by query/page; also track indexed canonical URLs and field CWV status after any verified deployment.

**Audit date:** 5 November 2026  
**Website:** https://arpranindustries.com/  
**Business context:** Natural stone supplier and exporter from Jaipur, India; international buyers in Australia, USA, UK, Europe and other markets.

## Scope and evidence

This audit reviewed the Vite/React source, public route configuration, shared SEO component, static HTML head, robots and sitemap files, export market data, product/category data, blog templates, and image usage. The live site could not be fetched by the available browser inspection tool. Accordingly, statements below distinguish source-confirmed defects from items that need a live crawl, Search Console, or field measurements. No search volumes or ranking positions are asserted. CMS content is runtime-managed and is not necessarily present in the repository, so CMS-specific values should be checked on the deployed pages.

## Executive summary

The site has useful foundations: responsive viewport configuration, route-aware metadata and canonicals, a robots file, a sitemap, descriptive image alt text on inspected public image elements, lazy loading on most below-the-fold imagery, and breadcrumb JSON-LD for product category routes. The main risk is that this is a client-rendered SPA: route titles, descriptions, canonical tags, localized copy and structured data are populated in `useEffect`, after the initial HTML. Search and social crawlers that do not execute or wait for JavaScript may only see the homepage metadata and LocalBusiness schema on every route. The static sitemap is also incomplete relative to configured export-market routes and product detail routes.

## Page inventory: source-defined SEO metadata and headings

Metadata below describes component defaults, not necessarily the final CMS-overridden values in production. Final title is suffixed with ` | ARPRAN Industries` by `SEO.jsx` unless already suffixed.

| URL / route | Source title and description | Heading structure / notes |
|---|---|---|
| `/` | “Luxury Natural Stone, Granite & Marble Exporter”; description covers direct quarry supply, granite, Makrana marble, sandstone and veneer from Jaipur | One H1; multiple H2 sections. Homepage title is broad; refine around a distinct commercial query. |
| `/about` | “About Our Heritage, Quarries & Infrastructure”; company/history description | One H1; first story subheading is an H3 (check heading hierarchy; H2 is preferable). |
| `/products` | Dynamic title: search term or active tab + “Natural Stone Collections”; description describes 250+ products | One H1, H2/H3 sections. Search/filter state changes title but canonical remains `/products`; avoid indexable search variants. |
| `/products/granite-series` | Service H1 used as title: “Natural Granite Slabs for Modern Architecture & Interiors”; descriptive category text | One H1, nested H2–H4; breadcrumb JSON-LD. |
| `/products/rough-blocks` | “Natural Granite Rough Blocks Supplier & Exporter”; description is generic natural-stone supplier copy | One H1 and nested sections. Body includes generic natural stone content; weaken rough-blocks relevance. |
| `/products/quartzite-series` | “Natural Quartzite Slabs & Premium Architectural Stone” | One H1 and nested sections; category-specific copy. |
| `/products/sandstone-series` | “Natural Sandstone Slabs, Tiles & Architectural Stone” | One H1 and nested sections; category-specific copy. |
| `/products/slate-stone` | Service data supplies category-specific title/H1 and description | One H1 expected; verify final CMS copy and meta on live route. |
| `/products/stone-veneer` | Service data supplies category-specific title/H1 and description | One H1 expected; verify final CMS copy and meta on live route. |
| `/products/limestone-series` | Service data supplies category-specific title/H1 and description | One H1 expected; verify final CMS copy and meta on live route. |
| `/products/marble-series` | Service data supplies category-specific title/H1 and description | One H1 expected; verify final CMS copy and meta on live route. |
| `/products/landscaping-and-furniture` | Shared multi-product category metadata | One H1 expected; broad topic risks overlapping paving, pebble, furniture and stone-article intent. |
| `/blog` | “Architectural Stone Journal & Material Insights”; article guides description | One H1; individual posts open in modal, not distinct URLs. |
| `/contact` | “Contact Us & Request Natural Stone Quotation” | One H1; export/RFQ supporting headings. |
| `/international-exports` | “International Natural Stone Exports from India” | One H1, country selection and export details. |
| `/exports/:marketSlug` (12 copy-enabled markets) | Distinct translated title and description from `LOCALIZED_EXPORT_COPY` | One H1 and supporting H2/H3. Route list and language details below. |
| `/finishes`, `/services`, `/services/:slug` | Redirects to products/category routes in client router | Verify host-level redirect status; client-side navigation is not a reliable HTTP redirect for crawlers. |
| `/login`, `/signup`, `/dashboard`, `/admin/*` | Auth pages have their own titles; route robots directive is noindex for private routes | Private/auth routes should remain excluded; verify response headers/robots on live pages. |
| Unknown routes | Not-found component; app-level default is noindex | Ensure actual HTTP status is 404 (SPA fallback can return 200 soft-404). |

## Findings

Each finding includes affected URL(s), exact issue, impact, fix, and priority.

### 1. Route metadata is client-side only

- **URL:** All public routes, especially `/about`, `/products/*`, `/blog`, `/contact`, `/international-exports`, `/exports/*`
- **Exact problem:** `SEO.jsx` changes `document.title`, description, canonical, alternates and product breadcrumb JSON-LD inside `useEffect`. `index.html` ships only homepage title/description/canonical/LocalBusiness JSON-LD. Route content is also rendered by React.
- **SEO impact:** Crawlers and link unfurlers that inspect initial HTML without full JS execution can see duplicate homepage metadata or little route content; discoverability and social previews become inconsistent.
- **Recommended fix:** Prefer static rendering/SSG or prerender each public landing page with its route-specific title, description, canonical, headings, links and structured data in initial HTML. Confirm Google-rendered HTML and representative non-Google crawlers after deployment.
- **Priority:** **High**

### 2. Sitemap omits configured export destinations and potential indexable pages

- **URL:** `/sitemap.xml`; configured missing routes include `/exports/australia`, `/exports/kenya`, `/exports/mauritius`, `/exports/new-zealand`, `/exports/nigeria`, `/exports/singapore`, `/exports/south-africa`; `/exports/usa` and `/exports/uk` are not configured at all.
- **Exact problem:** `src/data/exportMarkets.js` defines 19 destinations, 12 with localized copy. `public/sitemap.xml` includes only 12 copy-enabled markets and omits those seven configured routes. It also omits noindex-dependent routes intentionally, but there is no sitemap generation from actual routable/indexable content.
- **SEO impact:** Search engines may not discover or refresh eligible localized landing pages efficiently; sitemap URL set can drift from app routes. USA and UK have no dedicated destination pages despite being target markets.
- **Recommended fix:** Generate sitemap from the same route/content source used by the app and include only canonical, indexable, live pages. Add USA/UK localized export pages only with genuinely useful destination-specific content. Validate each listed URL returns 200 and canonicalizes to itself.
- **Priority:** **High**

### 3. Localized destination page coverage and hreflang are incomplete

- **URL:** `/international-exports`, `/exports/*`
- **Exact problem:** Hreflang alternates are generated only for entries with localized copy; the generic destination listing alternates to all copy-enabled destinations. Australia, USA and UK are important target markets but have no localized page copy; Australia has a configured market record but no copy and is consequently rendered as not found. There is no English global `en` or `x-default` self-reference on all pages as an explicit return-linked cluster; `x-default` points to `/international-exports` only on localized pages.
- **SEO impact:** International landing coverage is inconsistent; broken Australia route may be linked from market selector while excluded from sitemap. Incorrect or incomplete hreflang clusters can cause wrong language/region page selection.
- **Recommended fix:** Publish only localized routes with substantial unique, accurate content; add Australia/USA/UK destination pages with market-relevant products, trade terms and shipping/inquiry details, and include in sitemap. Implement a reciprocal hreflang cluster with valid language-region codes, self-reference and x-default; avoid using country URLs as language alternates unless the page is actually localized.
- **Priority:** **High**

### 4. No distinct product URLs for individual stone varieties

- **URL:** `/products` and `/products/:categorySlug` (product cards/modal)
- **Exact problem:** Individual stone entries open a `ProductModal`; visible catalog items do not have dedicated crawlable product URLs. The product collection page has filtering/search UI but no product-specific canonical page.
- **SEO impact:** High-intent queries for named varieties (e.g., Makrana White Marble, Black Galaxy Granite, Jaisalmer Yellow Sandstone) cannot land on a focused page with stable metadata, specifications, images and inquiry links. Modal content is less discoverable and shareable.
- **Recommended fix:** Create indexable detail URLs for priority varieties only where useful unique content and verified specifications are available. Include stable title/description/H1, image alt, availability/inquiry CTA, breadcrumb, Product schema only for actual product/offering data, and sitemap inclusion. Preserve current modal and catalog functionality.
- **Priority:** **High**

### 5. Blog articles are not independently addressable

- **URL:** `/blog` and each article opened through `BlogModal`
- **Exact problem:** `BlogPage.jsx` renders five fallback articles in an archive, and article action opens modal state; there is no article slug route or article-specific SEO component/canonical. CMS blog records also use modal behavior.
- **SEO impact:** Search engines cannot reliably index a durable URL per article, and readers cannot share/bookmark a page targeted to informational queries. Article structured data and canonical metadata cannot be assigned individually.
- **Recommended fix:** Give each published article a stable slug URL and route with server/prerendered unique content, title, description, author/reviewer/date, internal links and Article/BlogPosting schema. Keep the archive and modal as an enhancement if desired.
- **Priority:** **High**

### 6. Content overlap and uneven category targeting

- **URL:** `/`, `/products`, `/products/rough-blocks`, `/products/landscaping-and-furniture`, `/products/granite-series`, `/products/marble-series`, `/international-exports`, `/exports/*`
- **Exact problem:** Homepage and `/products` both target broad natural stone/granite/marble supplier collections. Rough-block page H1 is specific, but its hero description and “What Is” sections reuse generic natural-stone supplier information. Landscaping and furniture category combines several intents. International pages repeat common product/export language and may become thin if destination-specific detail is limited.
- **SEO impact:** Similar query targets can blur the preferred landing page; generic or repeated text reduces topical differentiation and localized page value. It is not possible to confirm Google duplicate-content clustering without the deployed output.
- **Recommended fix:** Assign one primary intent to each route (homepage = supplier/exporter overview; category pages = material/application; international hub = destinations; localized pages = market service details). Make rough-block content about block grades, sizes, quarry sourcing, packing and buyer fit. Split broad landscaping category via substantive landing pages where supported by the catalog. Compare rendered CMS copy before claiming exact duplication.
- **Priority:** **Medium**

### 7. Meta titles can be long or dynamically search-oriented; keyword meta is not useful

- **URL:** `/products`, `/`, all CMS-overridden routes
- **Exact problem:** Product listing title includes active category/search term, while canonical remains `/products`; SEO component emits meta keywords. CMS titles can also already include a brand form other than exact `| ARPRAN Industries` and receive a duplicated suffix.
- **SEO impact:** Query state may create unstable snippets and duplicate title content; title truncation can obscure primary intent. `meta keywords` does not provide meaningful modern ranking value and is editorial overhead.
- **Recommended fix:** Keep a stable title/description for `/products`; use filter/search states as non-indexable UI state and ensure query variants canonicalize to the base. Audit final CMS titles for length, clarity, duplicate branding and unique descriptions. Remove meta keywords from the SEO process.
- **Priority:** **Medium**

### 8. Country selector can expose a not-found Australia destination

- **URL:** `/exports/australia`
- **Exact problem:** Australia exists in `EXPORT_MARKETS`, but `LocalizedExportPage` returns `<NotFoundPage />` when no `LOCALIZED_EXPORT_COPY` entry exists. Export hub links are rendered from `EXPORT_MARKETS`, making the configured country route discoverable but not valid.
- **SEO impact:** Internal broken route/soft 404 reduces crawl quality and weakens an important target market journey.
- **Recommended fix:** Either supply meaningful Australia copy and indexable metadata or remove the destination link/route until content exists. Ensure invalid market slugs return actual 404 status.
- **Priority:** **High**

### 9. Export pages and route values need live status/canonical verification

- **URL:** `/exports/*`, legacy aliases `/granite-stone`, `/marble-exporter-from-india`, `/quartzite-stone-exporters-in-india`, `/sandstone-exporter-manufactures-from-india`, `/limestone-exporters-in-india`, `/slate-stone-exporters-from-india`, `/natural-stone-veneer-sheets`, `/granite-rough-blocks-manufacturer-india`, `/pebbles-stone-manufacturers-india`, `/natural-stone-paving-exporters`, `/cobbles-stone`, `/stepping-stone-exporters-from-india`, `/stone-articles-furnitures`
- **Exact problem:** Legacy routes resolve in client code to category page content, but this mechanism does not guarantee HTTP 301/308 responses. `public/_redirects` contains only SPA fallback rules; it does not define explicit legacy redirects.
- **SEO impact:** Legacy URLs may return 200 with JS-rendered replacement content, fail on direct request, or be treated as soft redirects; link equity and canonical consolidation may be lost.
- **Recommended fix:** Configure host/CDN-level permanent redirects for deprecated aliases to their final `/products/...` targets; verify one-hop redirect, final 200, self-canonical and no loops. Add redirects only for valid historical URLs.
- **Priority:** **High**

### 10. Sitemap freshness and lastmod are absent

- **URL:** `/sitemap.xml`
- **Exact problem:** Static XML lists 23 URLs with no `lastmod`, change frequency or priority, and is duplicated under `release/sitemap.xml`; generated lists can drift from CMS services and redirects.
- **SEO impact:** Search engines can crawl stale/dead pages and miss new CMS content; absent `lastmod` itself is not a penalty but the static maintenance model is fragile.
- **Recommended fix:** Generate from validated canonical pages at build/deploy or CMS publication; include accurate `lastmod` only when actual substantive modification dates are known. Avoid maintaining divergent copies.
- **Priority:** **Medium**

### 11. Initial HTML structured data is overly broad; route-specific structured data is sparse

- **URL:** `/` (all routes receive the initial document); `/products/:categorySlug`; `/blog`
- **Exact problem:** `index.html` declares `LocalBusiness` globally, while route-specific JSON-LD is only a `BreadcrumbList` inserted client-side for product category routes. Product detail pages and article pages are absent; organization and business entity types are not clearly separated. LocalBusiness is appropriate only if address/contact represent an eligible staffed local business location.
- **SEO impact:** Schema may be duplicated across every SPA route and fail to reflect page content; product/article rich result eligibility and breadcrumb parsing are limited. Incorrect business entity type/data risks invalid markup.
- **Recommended fix:** Render Organization (and only appropriate LocalBusiness subtype if applicable) consistently with verified business details; add server-rendered BreadcrumbList and Article markup on actual article URLs. Add Product/Offer only for actual product-specific entities with accurate, visible price/availability data; do not fabricate offer details. Validate with Schema.org/Rich Results tools.
- **Priority:** **Medium**

### 12. Internal linking favors broad archive and modal interactions

- **URL:** `/`, `/products`, `/products/:categorySlug`, `/blog`, `/international-exports`
- **Exact problem:** Product cards and blog “Read Full Guide” actions are buttons that open modal state rather than crawlable anchors to durable page URLs. Main category paths do exist, but the archive’s filtering and “Load More” behavior are client-side.
- **SEO impact:** Search engines and assistive/low-JS clients get fewer crawlable contextual links to product/article content; deep catalog pages are dependent on rendered interactions.
- **Recommended fix:** Use normal anchor links for indexable category, product and article destinations; retain modal quick view as supplementary action. Add contextual links from relevant category pages to guides and product details and breadcrumbs linking back to parents.
- **Priority:** **Medium**

### 13. Mobile SEO and Core Web Vitals are not verifiable from repository source

- **URL:** All public URLs
- **Exact problem:** Viewport tag and responsive Tailwind breakpoints are present. No CrUX/PageSpeed/Lighthouse field data or mobile crawler output is available in this audit. Main bundle, third-party font, chat widget and image behavior require deployed measurement.
- **SEO impact:** Potential LCP/INP/CLS issues can affect user experience and search performance; source review alone cannot establish pass/fail or specific metric values.
- **Recommended fix:** Measure representative templates (home, category, products, contact, localized export) with PageSpeed Insights/CrUX and mobile Lighthouse; record LCP, INP, CLS and TTFB. Prioritize actual measured bottlenecks, especially hero asset, font loading, modal/chat JS and layout shifts.
- **Priority:** **Medium** (measurement); elevate based on field data

### 14. Image delivery needs dimension/weight and responsive-format verification

- **URL:** Homepage hero and all `/products/*`, `/about`, `/blog` image galleries
- **Exact problem:** Source uses mostly JPG images; some are lazy-loaded and decoded asynchronously, while hero images are eager and the first hero is preloaded. The component does not show `srcSet`/`sizes` or responsive image variants in inspected templates. Large image byte sizes and intrinsic dimensions were not measured.
- **SEO impact:** Oversized hero and catalog images can delay LCP and consume mobile bandwidth; missing responsive variants can deliver desktop-resolution images to small screens.
- **Recommended fix:** Inventory deployed image bytes/dimensions; create appropriately sized AVIF/WebP variants and responsive `srcSet`/`sizes`; preserve descriptive alt text. Keep only the true LCP hero eager/preloaded, lazy-load offscreen images, set width/height or aspect ratio to reduce CLS, and compress after visual review.
- **Priority:** **Medium**

### 15. Alt attributes: source coverage is good; CMS input quality is unverified

- **URL:** Public images on `/`, `/about`, `/products`, `/products/:categorySlug`, `/blog`, product/article modals
- **Exact problem:** All inspected public `<img>` elements have `alt` attributes. Product/category images use names/titles, often concise; dynamic CMS image and `alt_text` values may be blank, generic, duplicated, or include keyword-heavy titles. Admin uploader supports alt text but production data was unavailable.
- **SEO impact:** Blank or generic alt text weakens accessibility and image understanding; decorative images with redundant alt may add noise.
- **Recommended fix:** Crawl rendered production pages to find empty alt values. Ensure each informative stone image has natural descriptive alt (stone name + distinguishing visible detail/application where factual), and use empty alt for decorative images. Populate and QA CMS alt fields.
- **Priority:** **Low** (source does not confirm missing attributes)

### 16. Crawlability/indexability relies on runtime robots logic

- **URL:** All routes; notably `/login`, `/signup`, `/dashboard`, `/admin/*`, unknown paths
- **Exact problem:** App writes a robots meta tag in `useEffect`; static HTML starts with `index, follow`. Private routes become `noindex, nofollow` only after JS runs. Unknown routes resolve to a React not-found view, while static host fallback serves `/index.html` with status likely 200. Robots.txt disallows admin/login/signup/dashboard, making robots directives on blocked routes unavailable to crawlers.
- **SEO impact:** A crawler can index auth URLs before executing JS or fail to see noindex on blocked paths; unknown routes can become soft 404s. Disallowing pages also prevents Google from seeing their noindex directives (though it does not make them indexable by itself).
- **Recommended fix:** Set route-specific robots and HTTP status at server/edge/prerender layer. Return 404/410 for unknown URLs. Choose either robots disallow or crawlable noindex for private pages based on desired handling; keep sensitive functionality protected independently of robots.
- **Priority:** **High**

### 17. Canonical consistency is runtime-dependent and needs deployed checks

- **URL:** All public URLs; especially `/products` with search/filter state and trailing-slash/host variants
- **Exact problem:** `SEO.jsx` creates canonical from `canonicalPath` and optional CMS override after hydration. `index.html` always has root canonical. Canonical path values in page components are mostly explicit and product category routes get self URLs. Host-level HTTP/HTTPS, www/non-www, trailing slash and query normalization are not demonstrated by `_redirects`.
- **SEO impact:** Non-JS crawlers may receive homepage canonical on every route; URL variants can split signals if host redirects/canonicalization disagree. A CMS override can point to an unrelated URL.
- **Recommended fix:** Ensure every canonical URL is absolute, 200, indexable, self-referential, and consistent with one preferred host and slash convention. Redirect variants at edge; exclude search/filter query variants or canonicalize them to the unfiltered route. Audit CMS canonical overrides.
- **Priority:** **High**

### 18. Potential copy quality and factual claims need editorial validation

- **URL:** `/products/granite-series`, `/products/sandstone-series`, `/contact`, `/about`, blog articles
- **Exact problem:** Source includes precise technical claims (strength, absorption, standards, container capacity, transit lead times) and promotional superlatives; blog content is short, mostly 4–6 minute archive summaries, with at least one remote Unsplash image. Claims may vary by stone and need substantiation; the repository cannot verify current inventory or laboratory reports.
- **SEO impact:** Unsupported or generalized specifications can erode trust and lead to inaccurate product selection. Thin summaries may fail to satisfy informational intent despite keyword coverage.
- **Recommended fix:** Have subject-matter staff substantiate and qualify specifications by stone/finish/test method, show source/test context where appropriate, and expand priority guides to answer practical buyer questions with original images/examples. Keep business details unchanged unless verified by the business.
- **Priority:** **Medium**

## Keyword targeting and cannibalization review

The source targets relevant phrases, including “Indian natural stone supplier/exporter,” category queries for granite, marble, quartzite, sandstone, limestone and slate, “natural stone veneer,” and specific destination export phrases. The code alone cannot establish actual query overlap or rankings. Likely areas to monitor:

| Intended query family | Preferred page | Overlap / action |
|---|---|---|
| Indian natural stone supplier/exporter | `/` | Keep homepage as broad supplier overview; avoid repeating every category page’s generic supplier language as the primary angle. |
| Granite slabs supplier/exporter India | `/products/granite-series` | Homepage mentions granite prominently; make category page distinctly about slab options, finishes, applications and buyer specifications. |
| Indian marble / Makrana marble supplier | `/products/marble-series` + future Makrana product page | Blog Makrana article should inform, then link to commercial product page; avoid making both target the same transactional query. |
| Natural stone paving / sandstone paving exporter | Current landscaping category and sandstone category | Split intent in internal links/content if those are material product lines; select a single preferred page for paving buyer intent. |
| Natural stone export to destination | `/exports/{market}` | Do not create near-identical country pages with only country-name swaps; localize trade needs and shipping content. |
| Named stone varieties | Future dedicated variety pages | Currently catalog/modal content has no dedicated URL, so query intent is not mapped to stable landing pages. |

Use Search Console query-to-page reports, landing-page impressions and actual rendered text to confirm cannibalization before consolidating or changing content.

## Image review

Source-level public `<img>` elements inspected in `HomePage`, `AboutPage`, `ProductsPage`, `ServiceDetailPage`, `BlogPage`, `ProductModal`, `BlogModal` and logo component all include `alt`. Dynamic CMS image values still need a rendered crawl. The project contains many JPG product images and a broad `public/images/products` catalog; byte weight, dimensions, duplicate file variants and compression could not be measured from live delivery here. Most below-fold product/blog imagery uses lazy loading; hero imagery is eager and `/images/hero/slide-1.jpg` is preloaded in the static HTML.

## Robots, sitemap, schema and URL behavior

- `public/robots.txt` allows crawl generally, disallows `/admin`, `/login`, `/signup`, `/dashboard`, and names `https://arpranindustries.com/sitemap.xml`.
- `public/sitemap.xml` contains 23 fixed URLs, with no `lastmod`; it omits seven configured export routes with copy and some routes have potential page/data validity issues.
- `public/_redirects` only contains `/* /index.html 200` SPA fallback (duplicated). It does not establish permanent redirects for legacy paths or host/slash variants.
- Static `index.html` has a LocalBusiness JSON-LD node and homepage metadata. Product breadcrumb schema is inserted client-side. There is no route-specific server-rendered schema for products/articles.
- `getRouteRobotsDirective` indexes explicit public routes and known services, noindexes private and unknown routes; app runtime is responsible for injecting it.

## Broken links and redirect verification

The live site was inaccessible to this audit's browser fetch tool, so HTTP status, redirect chains, external link health and image 404s could not be confirmed. Source-level risk: `/exports/australia` has a market record without localized copy and can render not-found; legacy aliases resolve only in client router; SPA fallback can make invalid paths appear HTTP 200. Crawl all sitemap URLs and internal anchors with redirects enabled and verify final status, canonical target and no redirect chains. Test third-party brochure, WhatsApp, map and Unsplash references separately.

## Mobile and Core Web Vitals verification plan

Responsive viewport and breakpoint classes are present, but no measured Core Web Vitals values are available. Collect field CrUX/Search Console Core Web Vitals where available, and run mobile Lighthouse/PageSpeed on representative route templates. Record LCP/INP/CLS, not just scores, and test common mobile viewport widths, keyboard usability, tap targets, nav/menu behavior, modal interaction and layout stability. Prioritize changes based on observed field data.

## High-intent long-tail opportunities (hypotheses; no volume or difficulty claims)

These are intent-based ideas derived from the product catalog and exporter business. Validate wording using Search Console, customer RFQs, autocomplete and keyword research tools before committing new landing pages.

1. **Indian granite slab exporter for kitchen countertop fabricators** — dedicated category copy/specification, slab sizes, finishes, packing and quote requirements.
2. **Makrana white marble slabs supplier from India for hotel projects** — a substantive product page with current slab options, verified properties and project imagery.
3. **Black Galaxy granite slabs wholesale exporter from India** — variety landing page with finish, thickness, packing and inquiry details.
4. **Jaisalmer yellow sandstone paving supplier for UK landscaping projects** — destination-relevant application and specification guidance, without unsupported compliance claims.
5. **Indian sandstone paving exporter to Australia with crate shipping** — a real Australia destination page linked from export hub, addressing buyer concerns accurately.
6. **Natural stone veneer sheets for curved walls and backlit interiors supplier India** — product/application page plus installation and substrate guidance.
7. **Granite rough blocks for gangsaw buyers from India** — clarify block dimensions/grades available, inspection and loading process using verifiable data.
8. **Flamed granite paving slabs for outdoor pool areas exporter** — finish/application page with slip data only where tested and applicable.
9. **Indian quartzite slabs for commercial kitchen islands supplier** — distinguish natural quartzite from engineered quartz and explain care/specification variation.
10. **Mixed natural stone container order from India for importers** — export logistics guide based on confirmed packing and shipment policies.
11. **Natural stone supplier in India shipping to Germany / Italy / Poland** — enrich existing country pages with original localized buying and logistics detail.
12. **Stone slab export quotation from India: information importers should provide** — RFQ guide that supports contact conversion and links to category pages.

These opportunities can build relevance through useful niche landing pages, internal links and expertise; no outcome without backlinks is guaranteed.

## Prioritized action list

1. **High:** Ensure route-specific content and SEO metadata exist in initial HTML (SSG/prerendering) and unknown paths return 404.
2. **High:** Fix or remove `/exports/australia`; add genuinely useful USA/UK/Australia destination pages; align hreflang and sitemap.
3. **High:** Generate sitemap from valid canonical indexable routes; verify every listed URL returns 200 and self-canonical.
4. **High:** Add durable URLs for priority named products and blog posts so each can be crawled and shared independently.
5. **High:** Implement tested edge redirects for legacy aliases, host and slash variants.
6. **Medium:** Map query intent to one preferred page and rewrite generic/overlapping category copy only after reviewing deployed CMS content.
7. **Medium:** Measure field CWV and image payloads; optimize based on real data and preserve visual quality.
8. **Medium:** Add suitable route-level structured data after stable page URLs and initial HTML are in place.
9. **Low:** Audit CMS alt text and remove unused meta keywords.

## Validation checklist after implementation

- Crawl all sitemap URLs, internal anchors, redirects, canonicals, title/description/H1, robots directives and image alt values.
- Inspect initial response HTML and rendered DOM for representative routes.
- Verify redirects with HTTP status and final URL, including legacy aliases, www/non-www, HTTP/HTTPS and trailing slash.
- Validate XML sitemap, hreflang reciprocity, structured data, mobile usability and field CWV.
- Compare Search Console indexing and query-to-page reports after recrawl; use these to test cannibalization hypotheses.
