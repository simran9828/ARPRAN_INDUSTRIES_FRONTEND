import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SERVICES_LIST, GET_SERVICE_BY_SLUG } from '../src/data/servicesData.js';
import siteContent from '../src/data/siteContent.json' with { type: 'json' };
import { CATEGORY_SEO, getCanonicalUrl } from '../src/utils/seoMetadata.js';
import { getRouteRobotsDirective } from '../src/utils/seoRouting.js';

const roughBlocks = GET_SERVICE_BY_SLUG('rough-blocks');
const cmsRoughBlocks = siteContent.services['rough-blocks'];
const servicePage = readFileSync(new URL('../src/pages/ServiceDetailPage.jsx', import.meta.url), 'utf8');

test('rough-block page content matches rough-block processing intent in both source records', () => {
  for (const service of [roughBlocks, cmsRoughBlocks]) {
    assert.match(service.h1, /Rough Blocks.*Gangsaw and Cutter Processing/);
    assert.match(service.heroDescription, /granite rough blocks.*gangsaw and cutter processing/i);
    assert.match(service.whatIs.title, /Rough Blocks.*Gangsaw and Cutter Processing/);
    assert.match(service.whatWeProvide.title, /Rough Block/);
    assert.equal(service.faqs.length, 6);
    assert.ok(service.faqs.some(({ question }) => /dimensions/i.test(question)));
    assert.ok(!service.whatIs.paragraphs.join(' ').includes('marble, sandstone'));
  }
});

test('rough-block category metadata is relevant, unique and within existing description length rules', () => {
  const metadata = CATEGORY_SEO['rough-blocks'];
  assert.match(metadata.title, /Granite Rough Blocks.*Gangsaw Processing/);
  assert.match(metadata.description, /granite rough blocks.*gangsaw and cutter processing/i);
  assert.ok(metadata.description.length >= 100 && metadata.description.length <= 180);
  assert.equal(new Set(Object.values(CATEGORY_SEO).map(({ description }) => description)).size, SERVICES_LIST.length);
});

test('rough-block internal links target existing indexable category/catalog routes', () => {
  assert.deepEqual(roughBlocks.relatedLinks.map(({ href }) => href), ['/products/granite-series', '/products']);
  for (const { href } of roughBlocks.relatedLinks) {
    assert.equal(getRouteRobotsDirective(href), 'index, follow');
  }
  assert.match(servicePage, /service\.relatedLinks\.map/);
  assert.match(servicePage, /Related products and categories/);
});

test('rough-block URL and canonical mapping remain unchanged', () => {
  assert.equal(roughBlocks.slug, 'rough-blocks');
  assert.equal(getCanonicalUrl('/products/rough-blocks'), 'https://arpranindustries.com/products/rough-blocks');
  assert.equal(getRouteRobotsDirective('/products/rough-blocks'), 'index, follow');
});

test('rough-block technical fields remain the existing source values', () => {
  assert.deepEqual(roughBlocks.whatIs.specs, [
    { label: 'Extraction Source', value: 'Direct Leased Indian Quarries' },
    { label: 'Block Sizing', value: 'Gangsaw & Cutter Grade Boulders' },
    { label: 'Structural Integrity', value: 'Fissure & Crack Tested' },
    { label: 'Export Port', value: 'Mundra Port, Gujarat, India' }
  ]);
  assert.deepEqual(cmsRoughBlocks.whatIs.specs, roughBlocks.whatIs.specs);
});
