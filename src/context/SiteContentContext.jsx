import React, { createContext, useContext, useState } from 'react';
import { COMPANY_INFO } from '../data/stoneData';
import CATALOG_DATA from '../data/catalog.json';
import productionContent from '../data/siteContent.json';

const SiteContentContext = createContext(null);

function buildSiteContent(source = null) {
  // siteContent.json is a static frontend asset with no /uploads URLs.
  // Reuse it directly instead of recursively cloning its full product tree.
  const content = source || {};
  const hiddenCategory = (value = '') => {
    const name = value.toLowerCase();
    return name === 'quartz series' || name === 'wall cladding' || name.includes('semi-precious') || name.includes('semi precious');
  };
  const categories = Array.isArray(content.categories) ? content.categories : [];
  const products = Array.isArray(content.products) ? content.products.filter(product => !hiddenCategory(product.category_name || '')) : [];
  let catalogMap;
  const getCatalogMap = () => {
    if (catalogMap) return catalogMap;
    const mappedProducts = {};
    categories.forEach(category => {
      const name = category.catalog_category || category.name;
      if (name && !hiddenCategory(name)) mappedProducts[name] = [];
    });
    products.forEach(product => {
      const category = product.category_name || 'Granite Series';
      if (!mappedProducts[category]) mappedProducts[category] = [];
      mappedProducts[category].push({
        id: product.slug || `prod_${product.id}`,
        dbId: product.id,
        name: product.name,
        category: product.category_name,
        image: product.main_image,
        additional_images: product.additional_images,
        short_description: product.short_description,
        full_description: product.full_description,
        specifications: product.specifications,
        finishes: product.finishes,
        page: product.page_number
      });
    });
    catalogMap = Object.keys(mappedProducts).length ? mappedProducts : CATALOG_DATA;
    return catalogMap;
  };

  const fallbackSettings = {
    site_name: COMPANY_INFO.name,
    tagline: COMPANY_INFO.tagline,
    subtagline: COMPANY_INFO.subtagline,
    motto: COMPANY_INFO.motto,
    phone: COMPANY_INFO.contact.phone,
    whatsapp: COMPANY_INFO.contact.whatsapp,
    email: COMPANY_INFO.contact.email,
    address_jaipur: COMPANY_INFO.addresses.jaipur,
    address_uae: COMPANY_INFO.offices.uae.address,
    logo_url: '/logo.png',
    copyright_text: `${COMPANY_INFO.name}. All rights reserved.`
  };

  return {
    settings: { ...fallbackSettings, ...(content.settings || {}) },
    heroSlides: Array.isArray(content.heroSlides) ? content.heroSlides : [],
    categories: categories.filter(category => !hiddenCategory(category.name || category.catalog_category || '')),
    products,
    get catalogMap() { return getCatalogMap(); },
    pages: content.pages || {},
    blogs: Array.isArray(content.blogs) ? content.blogs : [],
    services: content.services || {},
    about: content.about || content.pages?.about || null,
    documents: Array.isArray(content.documents) ? content.documents : [],
    events: Array.isArray(content.events) ? content.events : [],
    gallery: Array.isArray(content.gallery) ? content.gallery : [],
    socialLinks: Array.isArray(content.socialLinks) ? content.socialLinks : [],
    seoSettings: Array.isArray(content.seoSettings) ? content.seoSettings : [],
    redirects: Array.isArray(content.redirects) ? content.redirects : [],
    pageImages: Array.isArray(content.pageImages) ? content.pageImages : [],
    footerLinks: Array.isArray(content.footerLinks) ? content.footerLinks : []
  };
}

export function SiteContentProvider({ children }) {
  const [value] = useState(() => buildSiteContent(productionContent));

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) throw new Error('useSiteContent must be used within a SiteContentProvider');
  return context;
}
