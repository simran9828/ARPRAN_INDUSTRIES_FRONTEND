export const PRODUCTION_ORIGIN = 'https://arpranindustries.com';

export const CATEGORY_SEO = Object.freeze({
  'granite-series': {
    title: 'Natural Granite Slabs for Architecture | Arpran Industries',
    description: 'Explore natural granite slabs for countertops, flooring and cladding. Ask Arpran Industries about available varieties, finishes and export quotations.',
    ogImage: '/images/hero/granite-series-hero.jpg'
  },
  'rough-blocks': {
    title: 'Natural Granite Rough Blocks for Gangsaw Processing | Arpran Industries',
    description: 'Explore granite rough blocks for gangsaw and cutter processing. Confirm available types, dimensions, inspection and export details with Arpran Industries.',
    ogImage: '/images/hero/rough-blocks-hero.jpg'
  },
  'quartzite-series': {
    title: 'Natural Quartzite Slabs and Stone | Arpran Industries',
    description: 'Explore natural quartzite for architectural interiors and exteriors. Request information about available varieties, finishes and export quotations.',
    ogImage: '/images/hero/quartzite-series-hero.jpg'
  },
  'sandstone-series': {
    title: 'Natural Sandstone Slabs, Tiles and Paving | Arpran Industries',
    description: 'Explore sandstone slabs, tiles and paving for architectural and outdoor projects. Ask about available materials, finishes and export quotations.',
    ogImage: '/images/hero/sandstone-series-hero.jpg'
  },
  'slate-stone': {
    title: 'Natural Slate Stone for Floors and Cladding | Arpran Industries',
    description: 'View natural slate stone for flooring, wall cladding and selected outdoor applications. Contact Arpran Industries about current options.',
    ogImage: '/images/hero/slate-stone-hero.jpg'
  },
  'stone-veneer': {
    title: 'Natural Stone Veneer Sheets | Arpran Industries',
    description: 'Explore flexible natural stone veneer sheets for feature walls and selected interior applications. Request product and export information.',
    ogImage: '/images/hero/stone-veneer-hero.jpg'
  },
  'limestone-series': {
    title: 'Natural Limestone Slabs and Tiles | Arpran Industries',
    description: 'Explore natural limestone for architectural floors, walls and other projects. Ask Arpran Industries about available varieties and finishes.',
    ogImage: '/images/hero/limestone-series-hero.jpg'
  },
  'marble-series': {
    title: 'Natural Marble Slabs for Interiors | Arpran Industries',
    description: 'View natural marble varieties for interior and architectural projects. Contact Arpran Industries to discuss available slabs and export enquiries.',
    ogImage: '/images/hero/marble-series-hero.jpg'
  },
  'landscaping-and-furniture': {
    title: 'Natural Stone Landscaping and Furniture | Arpran Industries',
    description: 'Explore natural stone for landscaping, paving and selected outdoor furniture. Ask about product availability and project quotations.',
    ogImage: '/images/hero/bright-landscaping-paving.jpg'
  }
});

export function getCategorySeo(canonicalPath = '') {
  const slug = canonicalPath.match(/^\/products\/([a-z0-9-]+)\/?$/i)?.[1]?.toLowerCase();
  return slug ? CATEGORY_SEO[slug] || null : null;
}

/** Append the configured brand only when a title does not already contain it. */
export function withSiteName(title = '', siteName = '') {
  const cleanTitle = String(title).trim();
  const cleanSiteName = String(siteName).trim();
  if (!cleanTitle || !cleanSiteName) return cleanTitle;

  // The configured name includes the legal suffix; editorial metadata often
  // already uses the shorter public brand “Arpran Industries”.
  const shortBrand = cleanSiteName.replace(/\s+(?:pvt\.?\s*ltd\.?|private\s+limited)$/i, '').trim();
  const titleLower = cleanTitle.toLocaleLowerCase();
  if ([cleanSiteName, shortBrand].some((brand) => titleLower.includes(brand.toLocaleLowerCase()))) {
    return cleanTitle;
  }

  return `${cleanTitle} | ${cleanSiteName}`;
}

export function findExactPageSeoRecord(seoSettings = [], canonicalPath = '') {
  const cleanCanonical = (!canonicalPath || canonicalPath === '/')
    ? '/'
    : canonicalPath.replace(/\/$/, '');
  const exactPageIdentifiers = cleanCanonical === '/'
    ? ['home']
    : [cleanCanonical, cleanCanonical.startsWith('/products/')
      ? cleanCanonical.slice('/products/'.length)
      : cleanCanonical.slice(1)];

  return seoSettings?.find((record) =>
    record.page_route === cleanCanonical ||
    record.page_route === canonicalPath ||
    (cleanCanonical === '/' && record.page_route === 'home') ||
    exactPageIdentifiers.includes(record.page_identifier)
  ) || null;
}

export function getCanonicalUrl(canonicalPath = '', exactPageSeoRecord = null) {
  return exactPageSeoRecord?.canonical_url || `${PRODUCTION_ORIGIN}${canonicalPath}`;
}

export function getProductCategoryBreadcrumbs(canonicalPath = '', pageTitle = '') {
  if (!/^\/products\/[a-z0-9-]+$/i.test(canonicalPath) || !pageTitle) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRODUCTION_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${PRODUCTION_ORIGIN}/products` },
      { '@type': 'ListItem', position: 3, name: pageTitle, item: getCanonicalUrl(canonicalPath) }
    ]
  };
}
