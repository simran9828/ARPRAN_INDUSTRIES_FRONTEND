import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ChatBotLauncher from './components/ChatBotLauncher';
const ProductModal = lazy(() => import('./components/ProductModal'));
const BlogModal = lazy(() => import('./components/BlogModal'));

// Context Providers
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';

// Pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ExportMarketsPage = lazy(() => import('./pages/ExportMarketsPage'));
const LocalizedExportPage = lazy(() => import('./pages/LocalizedExportPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));

import NotFoundPage from './components/NotFoundPage';
import { getRouteRobotsDirective, resolveUnmatchedRoute } from './utils/seoRouting';

/**
 * Resolve known stone-category aliases before showing a not-found page.
 */
function LegacyStoneRouteOrNotFound() {
  const location = useLocation();
  const route = resolveUnmatchedRoute(location.pathname);

  if (route.type === 'legacy-service') {
    return <ServiceDetailPage serviceSlugOverride={route.serviceSlug} />;
  }

  return <NotFoundPage />;
}

/**
 * ServiceSlugRedirect helper component
 * Redirects any legacy /services/:slug route directly to /products/:slug
 */
function ServiceSlugRedirect() {
  const { serviceSlug } = useParams();
  return <Navigate to={`/products/${serviceSlug || ''}`} replace />;
}

/**
 * ScrollToTop helper component
 * Automatically scrolls window to top upon route change
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

/**
 * AppContent Wrapper
 * Renders the public website shell and routes.
 */
function AppContent() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const location = useLocation();
  const { services: cmsServices } = useSiteContent();

  useEffect(() => {
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', getRouteRobotsDirective(location.pathname, cmsServices));
  }, [location.pathname, cmsServices]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased font-sans selection:bg-[#0A4E9B] selection:text-white">

      {/* Public website navigation */}
      <Navbar />

      {/* Routes */}
      <main className="flex-1">
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center" role="status" aria-label="Loading page"><span className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[#0A4E9B]" /><span className="sr-only">Loading page…</span></div>}>
        <Routes>
          {/* Public Website Routes */}
          <Route
            path="/"
            element={
              <HomePage
                onOpenProduct={(prod) => setSelectedProduct(prod)}
                onOpenBlog={(blog) => setSelectedBlog(blog)}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutPage />}
          />
          <Route
            path="/products"
            element={
              <ProductsPage
                onOpenProduct={(prod) => setSelectedProduct(prod)}
              />
            }
          />
          <Route
            path="/finishes"
            element={<Navigate to="/products" replace />}
          />
          <Route
            path="/blog"
            element={
              <BlogPage
                onOpenBlog={(blog) => setSelectedBlog(blog)}
              />
            }
          />
          <Route
            path="/contact"
            element={<ContactPage />}
          />
          <Route
            path="/international-exports"
            element={<ExportMarketsPage />}
          />
          <Route
            path="/exports/:marketSlug"
            element={<LocalizedExportPage />}
          />
          <Route
            path="/products/:categorySlug"
            element={
              <ServiceDetailPage
                onOpenProduct={(prod) => setSelectedProduct(prod)}
              />
            }
          />
          {/* Auto-redirect legacy /services paths to unified /products */}
          <Route
            path="/services"
            element={<Navigate to="/products" replace />}
          />
          <Route
            path="/services/:serviceSlug"
            element={<ServiceSlugRedirect />}
          />
          {/* Known legacy stone aliases and fallback route */}
          <Route
            path="*"
            element={
              <LegacyStoneRouteOrNotFound />
            }
          />
        </Routes>
        </Suspense>
      </main>

      {/* Universal Footer & Floating AI Concierge / WhatsApp (Public only) */}
      <>
        <Footer />
        <ChatBotLauncher />
        <WhatsAppButton />
      </>

      {/* Global Modals */}
      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}

        {selectedBlog && (
          <BlogModal
            blog={selectedBlog}
            onClose={() => setSelectedBlog(null)}
          />
        )}
      </Suspense>

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteContentProvider>
        <ScrollToTop />
        <AppContent />
      </SiteContentProvider>
    </BrowserRouter>
  );
}
