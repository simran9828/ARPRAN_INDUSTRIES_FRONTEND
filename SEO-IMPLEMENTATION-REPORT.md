# SEO Implementation Report — Rough Blocks

**Date:** 15 December 2026  
**Scope:** Approved improvement to `/products/rough-blocks` only.  
**Deployment:** Not deployed.  
**URL, canonical, sitemap and robots:** Preserved.

## Summary

Reworked the rough-block page copy so its H1, page introduction, explanatory section, service cards and FAQs focus on gangsaw/cutter-grade rough blocks and buyer selection questions. Added conditional contextual links to the existing granite slabs category and product catalog. Updated only this route’s title and description to align with the page content. Retained the existing technical specification values and avoided adding dimensions, performance figures, certifications, availability guarantees or new business claims.

The page data is represented in both `src/data/servicesData.js` and the runtime `src/data/siteContent.json` snapshot. Both were updated for consistency. A structural comparison against the pre-edit snapshot confirms all non-rough-block content in `siteContent.json` is unchanged.

## Before and after

| Page element | Before | After |
|---|---|---|
| H1 | `Natural Granite Rough Blocks Supplier & Exporter` | `Natural Granite Rough Blocks for Gangsaw and Cutter Processing` |
| Introduction | Broad natural-stone supplier copy listing granite, marble, sandstone, veneer and architectural products | Rough-block page introduction focused on gangsaw/cutter processing, current block information and details buyers should confirm |
| Main explanatory H2 | `What Is Natural Architectural Stone?` | `Rough Blocks for Gangsaw and Cutter Processing` |
| Explanatory content | General natural-stone formation and broad slab/interior/outdoor applications | Defines rough blocks as pre-cut boulders, describes their processing context, and asks buyers to confirm variety, dimensions, equipment fit and lot details |
| Service section H2 | `What We Provide: Natural Stone & Architectural Solutions` | `Rough Block Sourcing, Processing Fit and Export Details` |
| Service cards | General granite slabs/tiles, marble, and sandstone/landscaping | Quarry sourcing; sizing and processing fit; inspection and export details, each qualified as information in the current service record and subject to lot confirmation |
| FAQ | General natural-stone product/slab/veneer/export questions | Six rough-block questions covering use, available types/dimensions, saw fit, inspection, listed port and quote details |
| Internal links | No contextual link section for this service record | Crawlable links to `/products/granite-series` and `/products`, rendered only when a service record defines related links |
| Title | `Natural Stone Rough Blocks | Arpran Industries` | `Natural Granite Rough Blocks for Gangsaw Processing | Arpran Industries` |
| Meta description | `Review natural stone rough blocks for gangsaw processing and fabrication. Contact Arpran Industries to confirm available stone types and block details.` | `Explore granite rough blocks for gangsaw and cutter processing. Confirm available types, dimensions, inspection and export details with Arpran Industries.` |

The new description is 154 characters and meets the existing category description test’s 100–180 character range. The updated title and description are produced through the existing category SEO metadata flow. The canonical remains `https://arpranindustries.com/products/rough-blocks`.

## Exact files changed

1. `src/data/servicesData.js` — rough-block fallback title, H1, intro, supporting sections, FAQs, trust labels and related links. Existing specifications were not changed.
2. `src/data/siteContent.json` — matching rough-block runtime service content. This file was already untracked in the workspace; it was backed up and edited only at `services.rough-blocks`. A structural comparison confirms other JSON content is unchanged.
3. `src/utils/seoMetadata.js` — rough-block category title and description only. This file had pre-existing local modifications before this task; those were preserved.
4. `src/pages/ServiceDetailPage.jsx` — conditional responsive related-links section. This file also had pre-existing local changes before this task; those were preserved.
5. `tests/roughBlocksSeo.test.js` — new checks for both data sources, metadata rules, links/routes, canonical preservation and unchanged specification values.
6. `SEO-IMPLEMENTATION-REPORT.md` — this implementation record.

Pre-edit backups are in `seo-backup-2026-12-15-rough-blocks/` for the service data, site content snapshot, SEO metadata file and service page. The existing markup test was also copied there before the test strategy was narrowed to a new targeted test file; it was not modified.

The build generated local `dist/` output for verification. It was not deployed.

## Verification

- Targeted SEO tests: `node --test tests/roughBlocksSeo.test.js tests/seoRouting.test.js tests/seoMarkup.test.js` — **27 passed, 0 failed**.
- Full suite: `npm test` — **34 passed, 0 failed**.
- Production build: `npm run build` — **passed**, 1,519 modules transformed.
- Generated initial route metadata checked in `dist/seo-pages/products-rough-blocks.html`: updated title and description present; canonical remains `https://arpranindustries.com/products/rough-blocks`.
- No site deployment or production SEO configuration changes were made.

## Remaining SEO opportunities (not implemented)

- Obtain GSC query/page exports to determine the page’s actual impressions, queries, CTR and position; no ranking improvement is claimed from source changes.
- Confirm the verified GSC property and production canonical because prior reports note `arpran.com` vs `arpranindustries.com` host mismatch.
- Have operations verify the existing rough-block information (quarry sourcing, block grade, testing and port) and provide current lot-specific dimensions/variety details before adding them to the page.
- Review possible sandstone/landscaping and homepage/catalog/export query overlap only with query × page data; do not merge or retarget based on copy overlap alone.
- Consider durable product detail URLs only for varieties supported by GSC demand and unique verified content.
- Consider dedicated article routes and article-to-category links only after content/factual review and query prioritization.
- Verify the built candidate and production HTML/redirect behavior through the existing deployment runbook before any release.

No changes were made to other category pages or to the sitemap, robots, canonical helper, URL structure or product catalog.
