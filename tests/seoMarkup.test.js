import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { withSiteName } from '../src/utils/seoMetadata.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const apacheRules = readFileSync(new URL('../public/.htaccess', import.meta.url), 'utf8');
const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const jsonLd = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const siteContent = JSON.parse(readFileSync(new URL('../src/data/siteContent.json', import.meta.url), 'utf8'));

test('homepage source HTML has route-aligned title, description, canonical and social metadata', () => {
  assert.match(html, /<title>Natural Stone Supplier &amp; Exporter in India \| Arpran Industries<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/arpranindustries\.com\/"\s*\/>/);
  assert.match(html, /<meta\s+name="description"[\s\S]*?content="Source granite, marble, sandstone and flexible stone veneer directly from Arpran Industries/);
  assert.match(html, /<meta name="twitter:title"/);
  assert.match(html, /<meta name="twitter:description"/);
});

test('JSON-LD describes the verified website and business without fabricated rich-result claims', () => {
  assert.equal(jsonLd['@context'], 'https://schema.org');
  const website = jsonLd['@graph'].find((entry) => entry['@type'] === 'WebSite');
  const organization = jsonLd['@graph'].find((entry) => Array.isArray(entry['@type']) && entry['@type'].includes('LocalBusiness'));
  assert.ok(website);
  assert.ok(organization);
  assert.deepEqual(organization['@type'], ['Organization', 'LocalBusiness']);
  assert.equal(website.publisher['@id'], organization['@id']);
  assert.equal(organization.url, 'https://arpranindustries.com/');
  assert.equal(organization.address.addressCountry, 'IN');
  assert.ok(!JSON.stringify(jsonLd).match(/"(review|aggregateRating|price|offers)"\s*:/i));
});

test('homepage runtime SEO content matches its static first-response metadata', () => {
  const home = siteContent.seoSettings.find((record) => record.page_route === '/');
  assert.ok(home);
  assert.equal(withSiteName(home.meta_title, siteContent.settings.site_name),
    'Natural Stone Supplier & Exporter in India | Arpran Industries');
  assert.equal(home.meta_description,
    'Source granite, marble, sandstone and flexible stone veneer directly from Arpran Industries in Jaipur, India. Request an export quotation.');
  assert.equal(withSiteName(home.og_title, siteContent.settings.site_name),
    'Arpran Industries | Natural Stone Supplier & Exporter in India');
});

test('product count metadata matches the current 212 product, nine category catalog', () => {
  const products = siteContent.seoSettings.find((record) => record.page_route === '/products');
  assert.match(products.meta_title, /212/);
  assert.match(products.meta_title, /9 Collections/);
  assert.match(products.meta_description, /212 listed/);
  assert.doesNotMatch(JSON.stringify(siteContent), /250\+|12 Collections|12 comprehensive stone collections/i);
});

test('SEO redirects and spam 410 rules run before the SPA fallback without changing cache/security directives', () => {
  const contactAlias = apacheRules.indexOf('RewriteRule ^contact-us/?$ /contact [R=301,L,NC]');
  const retiredPortalsGone = apacheRules.indexOf('RewriteRule ^(?:login|signup|dashboard|admin)(?:/.*)?$ - [G,L,NC]');
  const spaFallback = apacheRules.indexOf('RewriteRule ^ index.html [L]');
  const unknownRouteGone = apacheRules.indexOf('RewriteRule !^(?:$|');
  assert.ok(contactAlias >= 0 && contactAlias < spaFallback);
  assert.ok(retiredPortalsGone >= 0 && retiredPortalsGone < spaFallback);
  assert.doesNotMatch(apacheRules, /seo-pages\/private\.html/);
  assert.ok(unknownRouteGone >= 0 && unknownRouteGone < spaFallback);
  assert.match(apacheRules, /unrelated or arbitrary paths become indexable SPA pages/i);
  assert.match(apacheRules, /RewriteRule !\^\(\?:\$[\s\S]*\[G,L,NC\]/);
  assert.match(apacheRules, /shopping\/077000845\/\?\$ - \[G,L,NC\]/);
  assert.match(apacheRules, /products\/858a9a2907094\/\?\$ - \[G,L,NC\]/);
  assert.match(apacheRules, /Header always set X-Content-Type-Options "nosniff"/);
  assert.match(apacheRules, /Header set Cache-Control "public, max-age=604800"/);
});

test('public app no longer mounts CMS or account portals', () => {
  assert.doesNotMatch(appSource, /AuthProvider|AdminLogin|AdminLayout|SignupPage|LoginPage|UserDashboardPage|ProtectedRoute/);
  assert.doesNotMatch(appSource, /path=["']\/(?:admin|login|signup|dashboard)/);
});
