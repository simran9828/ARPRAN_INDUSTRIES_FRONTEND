const OPTIMIZED_IMAGE_VERSION = '20261103';

const RESPONSIVE_IMAGE_WIDTHS = {
  '/images/hero/slide-1.jpg': [480, 768, 1280, 1920],
  '/images/hero/slide-2.jpg': [480, 768, 1280, 1920],
  '/images/hero/bright-landscaping-paving.jpg': [480, 768, 1280, 1920],
  '/images/hero/luxury-stone-villa.jpg': [480, 768, 1280, 1376],
  '/images/hero/granite-series-hero.jpg': [480, 768, 1280],
  '/images/hero/marble-series-hero.jpg': [480, 768, 1024],
  '/images/hero/rough-blocks-hero.jpg': [480, 768, 1280],
  '/images/hero/quartzite-series-hero.jpg': [480, 768, 1280],
  '/images/hero/sandstone-series-hero.jpg': [480, 768, 1280],
  '/images/hero/slate-stone-hero.jpg': [480, 768, 1280],
  '/images/hero/stone-veneer-hero.jpg': [480, 768, 1280],
  '/images/hero/limestone-series-hero.jpg': [480, 768, 1280],
  '/images/finish-polished.jpg': [480, 768, 1280],
  '/images/finish-flamed.jpg': [480, 768, 1280],
  '/images/finish-honed.jpg': [480, 768, 1280],
  '/images/blog-granite.jpg': [480, 768, 1280],
  '/images/blog-makrana.jpg': [480, 768, 1200],
  '/images/stone-finishes-guide.jpg': [480, 768, 1280]
};

const ORIGINAL_HERO_SOURCES = new Set([
  '/images/hero/slide-1.jpg',
  '/images/hero/slide-2.jpg',
  '/images/hero/bright-landscaping-paving.jpg',
  '/images/hero/luxury-stone-villa.jpg'
]);

/** Add a cache key only to bundled image paths that were recompressed. */
export function getImageUrl(imageUrl) {
  if (typeof imageUrl !== 'string' || !imageUrl.startsWith('/images/')) return imageUrl;

  const [path, ...queryParts] = imageUrl.split('?');
  const query = new URLSearchParams(queryParts.join('?'));
  query.set('v', OPTIMIZED_IMAGE_VERSION);
  return `${path}?${query.toString()}`;
}

export function getResponsiveImageProps(imageUrl, sizes = '100vw') {
  if (typeof imageUrl !== 'string') return {};

  const sourcePath = imageUrl.split(/[?#]/, 1)[0];
  const widths = RESPONSIVE_IMAGE_WIDTHS[sourcePath];
  if (!widths) return {};

  const relativeBase = sourcePath
    .replace(/^\/images\//, '')
    .replace(/\.[^.]+$/, '');
  const srcSet = widths
    .map((width, index) => {
      const isLargestCandidate = index === widths.length - 1;
      const candidate = isLargestCandidate && ORIGINAL_HERO_SOURCES.has(sourcePath)
        ? getImageUrl(sourcePath)
        : getImageUrl(`/images/optimized/${relativeBase}-${width}.webp`);
      return `${candidate} ${width}w`;
    })
    .join(', ');

  return { srcSet, sizes };
}
