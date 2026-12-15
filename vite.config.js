import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import siteContent from './src/data/siteContent.json' with { type: 'json' };
import { SERVICES_LIST } from './src/data/servicesData.js';
import { EXPORT_MARKETS, LOCALIZED_EXPORT_COPY } from './src/data/exportMarkets.js';
import { CATEGORY_SEO, PRODUCTION_ORIGIN, withSiteName } from './src/utils/seoMetadata.js';

const escapeHtml = (value = '') => String(value)
  .replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function setMeta(html, attribute, key, content) {
  const escaped = escapeHtml(content);
  const matcher = new RegExp(`<meta\\s+[^>]*${attribute}=["']${key}["'][^>]*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function setCanonical(html, canonical) {
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, '');
  return canonical ? html.replace('</head>', `    <link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`) : html;
}

function staticSeoHtmlPlugin() {
  const publicRoutes = [
    '/', '/about', '/products', '/blog', '/contact', '/international-exports',
    ...SERVICES_LIST.map(({ slug }) => `/products/${slug}`)
  ];
  const routeSeo = new Map();
  for (const route of publicRoutes) {
    const record = siteContent.seoSettings.find((item) => item.page_route === route || (route === '/' && item.page_route === 'home'));
    if (route.startsWith('/products/')) {
      const slug = route.split('/').at(-1);
      const category = CATEGORY_SEO[slug];
      routeSeo.set(route, {
        ...category,
        ogImage: `${PRODUCTION_ORIGIN}${category.ogImage}`,
        canonical: `${PRODUCTION_ORIGIN}${route}`,
        robots: 'index, follow'
      });
    } else if (route === '/international-exports') {
      routeSeo.set(route, {
        title: 'International Natural Stone Exports from India | Arpran Industries',
        description: 'Source granite, marble, sandstone, quartzite and stone veneer from India. Request a destination-specific export quotation for international projects.',
        canonical: `${PRODUCTION_ORIGIN}${route}`, robots: 'index, follow'
      });
    } else if (record) {
      routeSeo.set(route, {
        title: withSiteName(record.meta_title, siteContent.settings.site_name),
        description: record.meta_description,
        ogTitle: withSiteName(record.og_title || record.meta_title, siteContent.settings.site_name),
        ogDescription: record.og_description || record.meta_description,
        ogImage: record.og_image?.startsWith('http') ? record.og_image : `${PRODUCTION_ORIGIN}${record.og_image || '/logo.png'}`,
        canonical: `${PRODUCTION_ORIGIN}${route === '/' ? '/' : route}`,
        robots: 'index, follow'
      });
    }
  }
  for (const market of EXPORT_MARKETS) {
    const copy = LOCALIZED_EXPORT_COPY[market.slug];
    if (copy) routeSeo.set(`/exports/${market.slug}`, {
      title: copy.title,
      description: copy.description,
      canonical: `${PRODUCTION_ORIGIN}/exports/${market.slug}`,
      robots: 'noindex, nofollow'
    });
  }
  for (const [route, seo] of routeSeo) {
    seo.ogTitle ||= seo.title;
    seo.ogDescription ||= seo.description;
    seo.ogImage ||= `${PRODUCTION_ORIGIN}/logo.png`;
  }

  return {
    name: 'arpran-route-specific-initial-seo',
    apply: 'build',
    writeBundle(outputOptions) {
      const outputDirectory = resolve(outputOptions.dir || 'dist');
      const template = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8');
      const render = (seo) => {
        let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
        html = setMeta(html, 'name', 'description', seo.description);
        html = setMeta(html, 'name', 'robots', seo.robots);
        html = setMeta(html, 'property', 'og:title', seo.ogTitle);
        html = setMeta(html, 'property', 'og:description', seo.ogDescription);
        html = setMeta(html, 'property', 'og:type', 'website');
        html = setMeta(html, 'property', 'og:site_name', 'ARPRAN Industries');
        if (seo.canonical) html = setMeta(html, 'property', 'og:url', seo.canonical);
        else html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, '');
        html = setMeta(html, 'property', 'og:image', seo.ogImage);
        html = setMeta(html, 'name', 'twitter:title', seo.ogTitle);
        html = setMeta(html, 'name', 'twitter:description', seo.ogDescription);
        html = setCanonical(html, seo.canonical);
        return html;
      };
      const outputPath = (filename, html) => {
        const target = resolve(outputDirectory, filename);
        mkdirSync(resolve(target, '..'), { recursive: true });
        writeFileSync(target, html, 'utf8');
      };
      for (const [route, seo] of routeSeo) {
        const filename = route === '/' ? 'seo-pages/home.html' : `seo-pages/${route.slice(1).replaceAll('/', '-')}.html`;
        outputPath(filename, render(seo));
      }
      const privateHtml = render({
        title: 'Private Account Area | Arpran Industries',
        description: 'Private account area for Arpran Industries customers.',
        robots: 'noindex, nofollow', canonical: null,
        ogTitle: 'Private Account Area | Arpran Industries',
        ogDescription: 'Private account area for Arpran Industries customers.',
        ogImage: `${PRODUCTION_ORIGIN}/logo.png`
      });
      outputPath('seo-pages/private.html', privateHtml);
    }
  };
}



export default defineConfig({
  plugins: [react(), staticSeoHtmlPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');
          if (normalizedId.includes('/src/data/siteContent.json')) {
            return 'siteContent';
          }
          if (normalizedId.includes('/node_modules/lucide-react/')) {
            return 'lucide-icons';
          }
        }
      }
    }
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});

