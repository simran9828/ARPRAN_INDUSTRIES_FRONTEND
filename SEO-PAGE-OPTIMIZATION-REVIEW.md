# ARPRAN Industries — Page Optimization Review

**Prepared:** 15 December 2026  
**Purpose:** Prepare page-level SEO work for review and approval.  
**Scope:** Read `SEO-AUDIT.md`, `SEO-GSC-OPPORTUNITIES.md`, `SEO-IMPROVEMENT-PLAN.md`, source content/rendering and existing SEO tests.  
**Changes made:** None. No site files or production SEO configuration were modified.

## 1. Evidence limits and prior work protected

The prior reports record implementation of route/category metadata and canonicals, homepage metadata, 212-product/9-collection catalog metadata, robots/sitemap configuration, product-category breadcrumbs, known aliases and initial route-specific HTML generation in the Vite build. This report does not repeat those tasks.

There is still no authenticated GSC query/page export. The site-level baseline previously supplied (17 clicks, 246 impressions, 6.9% CTR, average position 25.9) does not identify an individual query, URL, page CTR or ranking. It cannot confirm cannibalization or prove any listed route ranks 20–30. All page performance fields below are therefore **unknown**. The requested host (`arpran.com`) also still differs from the repo-configured host (`arpranindustries.com`); existing reports say to verify property and production canonical before domain edits.

## 2. Strongest source-based page opportunities

“Strongest” here means the clearest content/architecture fit visible in the project—not measured traffic potential. GSC demand, ranking, click value and expected lift remain unknown.

| Priority | Exact URL | Existing page evidence | Issue / intent fit | Current GSC performance |
|---|---|---|---|---|
| P1 | `https://arpranindustries.com/products/rough-blocks` | `servicesData.js` gives the page a rough-block H1/tagline and block-specific specs, but the hero description and “What We Provide” content discuss the broad natural-stone collection; `whatIs.title` is “What Is Natural Architectural Stone?”. | Page intent starts as rough-block supply for gangsaw/cutter buyers, then shifts to a general natural-stone supplier. The sharpest content relevance gap in the reviewed service data. | Unknown; no query/page export. |
| P1, structural | `https://arpranindustries.com/products` and existing `/products/{category}` routes | Products/category pages show catalog items in interactive UI; category detail view opens product modal actions. | Named varieties lack stable dedicated landing URLs per the prior audit. Useful only if GSC shows demand for specific products and the business can provide unique verified data. | Unknown. |
| P2, structural | `https://arpranindustries.com/blog` | Five fallback guides are represented in `BlogPage.jsx`; “Read Full Guide” invokes `onOpenBlog` rather than a normal article URL. | Searchers cannot land on a stable article-specific URL from these cards; archive excerpts do not answer all article intents in the card itself. | Unknown. |
| P2, validation needed | `https://arpranindustries.com/products/sandstone-series` and `https://arpranindustries.com/products/landscaping-and-furniture` | Sandstone route explicitly covers slabs, tiles and paving. Landscaping route groups paving/landscaping/furniture, as already flagged by prior audit. | Possible shared paving/stone-outdoor intent, but service data alone does not show actual query overlap or that the content is duplicative. | Unknown; overlap unconfirmed. |
| P2, validation needed | `https://arpranindustries.com/`, `https://arpranindustries.com/products`, `https://arpranindustries.com/international-exports` | Source gives these separate supplier/home, catalog, and export-hub roles. | Broad supplier/export language appears across multiple page families; assign query ownership only after seeing GSC query-to-page data. | Unknown; overlap unconfirmed. |

## 3. Search intent and content gaps

### Rough blocks — `/products/rough-blocks`

Source shows a direct mismatch:

- H1/title intent: “Natural Granite Rough Blocks Supplier & Exporter”.
- Tagline: quarry sourcing for gangsaw boulders and monolithic raw blocks.
- Body intro instead lists granite, marble, sandstone, veneer and architectural products generally.
- “What Is” explains natural architectural stone and slab applications rather than rough-block procurement.
- “What We Provide” lists granite slabs/tiles, marble, and sandstone/landscaping, rather than rough-block types/grades and processor buying information.
- The page does include rough-block-oriented specifications (extraction source, block sizing, integrity checks and export port) and a quote flow. These should be retained only after operations confirms each claim and availability.

Suggested content outline (factual inputs must be confirmed):

1. **H1:** Natural Granite Rough Blocks for Gangsaw and Cutter Processing
2. **H2:** Available Rough Block Types and Buyer Requirements — list only currently supplied stone types and buyer-selectable dimensions/grades.
3. **H2:** Block Dimensions, Inspection and Selection — explain measurable tolerance/inspection practices only when documented.
4. **H2:** Quarry Sourcing and Export Packing — confirm quarry source, packing method, port and shipment process.
5. **H2:** Request a Rough Block Quote — specify information buyers should submit (stone, dimensions, quantity, destination, processing line).
6. **FAQ:** minimum/typical dimensions, grade/defect inspection, block selection, packing, port and quotation details; answer only with verified company policy.

Suggested title and description are **drafts, not a recommendation to overwrite current metadata without query evidence**:

- Candidate title: `Natural Granite Rough Blocks for Gangsaw Processing | Arpran Industries`
- Candidate description: `Explore granite rough blocks for gangsaw and cutter processing from Arpran Industries. Confirm available stone types, block dimensions, inspection details and export quotations with our team.`

GSC gate: establish that `/products/rough-blocks` receives impressions for rough-block/block-supplier/processor-intent queries and inspect actual displayed title/snippet before changing metadata. No ranking or volume is claimed for those illustrative query themes.

### Product/category pages

The shared `ServiceDetailPage.jsx` template already has a category H1, explanatory H2, service cards, a category-variety section and an FAQ section. Granite, quartzite, sandstone and marble content is materially more specific than rough-block content in `servicesData.js`; do not rewrite it solely because the aggregate site position is low.

For content completeness, review each category against buyer questions using verified product/operations data:

- material/variety available now;
- suitable applications and limitations by variety/finish;
- selectable sizes, thicknesses and finishes;
- inspection, fabrication and packaging details;
- inquiry information needed for an accurate quote.

Some service records contain technical figures and broad performance claims. Retain only values substantiated for the relevant material; do not generalize one stone’s specification to the whole category. Specific query targeting and title changes require GSC rows.

### Article pages

The five fallback article titles are:

- `Top Indian Granites Trending in Luxury Architecture`
- `Polish vs. Flamed vs. Honed: Selecting the Right Stone Finish`
- `The Timeless Legacy of Makrana White Marble`
- `The Ultra-Thin Stone Revolution: Designing With 2mm Flexible Veneers`
- `Specifying Sandstone Paving for Extreme Climate Resilience`

These titles cover informational themes, but source implementation places full content behind archive-card modal actions and gives articles no independent URL. The body copy contains precise material/test/performance statements; verify each with documented references and editorial review before expanding or republishing. Prioritize a durable article URL only after GSC shows impressions or business owners approve the topic based on demonstrated customer questions. Add contextual links from an article to its relevant category and quote path when the destination is useful.

## 4. Category overlap assessment

No keyword cannibalization is confirmed. The report can identify **potential semantic overlap only**:

| Page pair | Potential shared subject | Distinct intent to preserve | Evidence needed to diagnose overlap |
|---|---|---|---|
| `/products/sandstone-series` ↔ `/products/landscaping-and-furniture` | Sandstone paving, outdoor stone, landscaping | Material-specific sandstone collection vs broader outdoor products/furniture | GSC query × page rows over the same time period; compare whether identical queries repeatedly surface both pages and whether Google alternates the landing URL. |
| `/` ↔ `/products` ↔ `/international-exports` | Indian natural stone supplier/exporter | Company overview vs browseable catalog vs destination/export logistics | Query/page export and actual snippets; overlapping words in source do not establish cannibalization. |
| `/products/granite-series` ↔ Makrana/granite article cards on `/blog` | Granite or marble information | Commercial slab collection vs informational material guide | Query/page rows; articles currently have no separate URL, so the archive may be the only measurable landing URL. |
| `/products/rough-blocks` ↔ `/products/granite-series` | Granite | Raw block supply for processing vs finished slabs for fabrication/project use | Query/page rows and separate intent review; current rough-block broad copy is a content issue, not proof of cannibalization. |

Do not merge pages, change canonicals, or retarget category titles based on this hypothesis list.

## 5. Internal linking review

Confirmed in source:

- Category page variety cards/thumbnails in `ServiceDetailPage.jsx` are clickable `div`/`button` modal actions, not anchor links to stable product URLs.
- Blog archive “Read Full Guide” controls call `onOpenBlog`, not an article `Link`/anchor.
- Product category route mapping exists and is tested; category breadcrumb JSON-LD is already implemented and tested. Avoid repeating or replacing those existing foundations.

Suggested next-phase links (conditional):

1. When a product has an approved, indexable detail URL, expose a normal crawlable product anchor in the category catalog; keep the modal as an optional quick view.
2. When an article receives its own stable route, link its title/card with an anchor and add a contextual in-body link to its relevant category (e.g., granite guide → granite category; finish guide → applicable stone category; Makrana guide → marble category; sandstone paving guide → sandstone category).
3. Add contextual links between sandstone and landscaping pages only where the user task naturally crosses from material to application. Avoid a sitewide repeated keyword-anchor block.
4. Keep contact/quotation CTAs as user actions; do not present them as substitutes for descriptive internal links.

## 6. Suggested page metadata and headings

Existing implementation wins over speculative edits. These are review candidates, and their adoption should wait for the stated evidence/approval gate.

| URL | Existing metadata / H1 evidence | Suggested change | Status / priority |
|---|---|---|---|
| `/products/rough-blocks` | Category SEO title `Natural Stone Rough Blocks | Arpran Industries`; H1/service title `Natural Granite Rough Blocks Supplier & Exporter`; current category description is concise but less explicit about granite/processing. | Candidate title/description and H2 outline in section 3. The title/H1 alignment and body should converge on rough-block procurement, with verified details. | Content rewrite is source-supported; publish only after factual review. Metadata title/description requires GSC query/snippet evidence. P1. |
| `/products/granite-series` | Unique category SEO metadata already exists (`Natural Granite Slabs for Architecture…`); category title/H1 is slab and application specific. | Keep current title/description. Possible H2 refinement: applications by indoor/outdoor use, finishes and buyer specification checklist, if source facts support it. | No metadata rewrite. Add content only for a confirmed query/customer gap. P2. |
| `/products/sandstone-series` | Unique metadata already mentions slabs, tiles and paving; page H1/category content is sandstone-specific. | Preserve metadata. If query rows show paving intent, make paving applications, finish/specification and installation constraints easier to find; link to landscaping category where it helps. | GSC gate for wording/target page. P2. |
| `/products/landscaping-and-furniture` | Unique metadata already covers landscaping/furniture; category combines outdoor items. | Keep title for now. If GSC shows distinct query clusters, consider dedicated pages only for substantive catalog-backed subcategories; do not split based on labels alone. | GSC and content-quality gate. P2. |
| `/products/marble-series` | Unique metadata already targets marble slabs/interiors. | Preserve metadata. Add a Makrana/variety subsection only if inventory facts and GSC demand support it; link to an independently addressable heritage guide if that route is later created. | GSC/content gate. P2. |
| `/blog` | Existing archive title/description and H1 are editorial/journal oriented; five cards exist in fallback data. | Keep archive metadata. Article title/meta/headings should be authored per durable article route rather than putting multiple article targets into the archive metadata. | Architecture/content approval gate. P2. |
| `/` and `/products` | Homepage metadata is specifically tested; catalog metadata is tested for the 212 listed products/9 collections. | No changes. Preserve existing distinction and avoid another general supplier/catalog rewrite. | Completed work protected. |

## 7. Verify recommendations against implementation and tests

| Recommendation | Existing implementation checked | Existing test coverage checked | Conclusion |
|---|---|---|---|
| Rewrite rough-block body to match rough-block buying intent | `src/data/servicesData.js` lines around rough-block record; `ServiceDetailPage.jsx` renders the record’s hero text, H1, what-is text, service cards and FAQs. | `tests/seoRouting.test.js` tests rough-block alias/indexability behavior indirectly; no test found for rough-block body intent or copy. | New content opportunity. Preserve verified fields/route; fact-check specs. |
| Change category titles/descriptions | `src/utils/seoMetadata.js` defines nine category records; `ServiceDetailPage.jsx` chooses category metadata before service defaults. | `tests/seoRouting.test.js` asserts all nine categories have unique descriptions of 100–180 characters; no GSC CTR tests. | Existing metadata is implemented and guarded for uniqueness/length. Do not replace it absent query/snippet evidence. |
| Change homepage or catalog metadata | `index.html`, `src/data/siteContent.json`, `SEO.jsx`. | `tests/seoMarkup.test.js` checks homepage static/runtime metadata and the 212/9 catalog copy. | Completed and explicitly protected. |
| Add product/article internal links | Service/catalog cards and blog cards invoke modal handlers; there is no detail-route mapping in the examined UI. | SEO tests cover route/canonical/sitemap behavior, not article/product card anchors. | New structural work, but product/article URL architecture requires approved scope and GSC/content prioritization. |
| Change canonical/sitemap/robots or category route rules | Existing helpers, public files and generated route output already present. | `tests/seoRouting.test.js` asserts canonical behavior, sitemap route inventory and category metadata; `tests/seoMarkup.test.js` checks redirects/security rules. | Out of scope; no changes recommended. |
| Confirm category cannibalization | Source shows overlapping broad subject language only. | No test can prove GSC query overlap; none found for this. | Requires GSC query/page export; do not consolidate or retarget now. |

The existing test suite does **not** validate that category content is factually substantiated, meets specific customer questions, or links to crawlable product/article URLs. Those are review gaps, not reasons to alter protected metadata tests.

## 8. Implementation priority and approval gates

1. **P1, review-ready:** Rewrite the body of `/products/rough-blocks` around rough-block procurement using only company-confirmed facts. Keep the existing URL, canonical and category metadata unless GSC supports a snippet change.
2. **P1, GSC-dependent:** Inspect query/page rows for rough-block and named-product queries; prioritize detail pages only if demand and unique content are demonstrated.
3. **P2, GSC-dependent:** Analyze sandstone/landscaping and homepage/catalog/export query overlap before changing page targeting.
4. **P2, architecture approval:** Add stable article/product routes and crawlable links for selected content; retain current modal functionality. Require design/engineering review because this introduces route behavior.
5. **P2, editorial:** Fact-check product specifications and article claims; expand only the sections that answer confirmed buyer questions.

Implementation is paused pending user approval, as requested. After approval, the rough-block factual content inputs and any GSC query/page export should be available before editing. No production configuration changes are proposed.
