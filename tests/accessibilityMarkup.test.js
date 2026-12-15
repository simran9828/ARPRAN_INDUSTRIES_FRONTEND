import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const contact = read('../src/pages/ContactPage.jsx');
const service = read('../src/pages/ServiceDetailPage.jsx');
const navbar = read('../src/components/Navbar.jsx');
const footer = read('../src/components/Footer.jsx');
const products = read('../src/pages/ProductsPage.jsx');

test('Contact and service enquiry controls are programmatically connected to their visible labels', () => {
  const pairs = [
    [contact, 'contact-name'], [contact, 'contact-email'], [contact, 'contact-phone'],
    [contact, 'contact-country'], [contact, 'contact-stone-category'], [contact, 'contact-thickness'],
    [contact, 'contact-finish'], [contact, 'contact-quantity'], [contact, 'contact-message'],
    [service, 'service-name'], [service, 'service-phone'], [service, 'service-email'],
    [service, 'service-destination'], [service, 'service-message']
  ];

  for (const [source, id] of pairs) {
    assert.match(source, new RegExp(`htmlFor="${id}"`), `missing visible label for ${id}`);
    assert.match(source, new RegExp(`id="${id}"`), `missing matching control id for ${id}`);
  }
});

test('Search, newsletter and navigation controls expose accessible names and expanded state', () => {
  assert.match(footer, /aria-label="Work email for direct quarry updates"/);
  assert.match(products, /aria-label="Search stone name"/);
  assert.match(navbar, /aria-label="Search all natural stone varieties"/);
  assert.match(navbar, /aria-expanded=\{isSearchOpen\}/);
  assert.match(navbar, /aria-expanded=\{isMobileMenuOpen\}/);
  assert.match(navbar, /aria-label="Clear search"/);
});
