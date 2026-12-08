/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Static Prerender Entry Point for Independent Page HTML Generation
 */

import React from 'react';
import { renderToString } from 'react-dom/server';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SvgSprite } from './components/Icon';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Projects } from './pages/Projects';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { AppRoute, VALID_PAGE_ROUTES } from './types/app';
import {
  IS_STAGING,
  OFFICIAL_SITE_ORIGIN,
  buildPageJsonLd,
  getPageSeoConfig,
} from './utils/seo';

const noop = () => {};

export { VALID_PAGE_ROUTES, IS_STAGING, OFFICIAL_SITE_ORIGIN };

export function prerenderRoute(route: AppRoute) {
  const { config, canonicalUrl, absoluteImageUrl, robotsContent } = getPageSeoConfig(route);
  const jsonLd = buildPageJsonLd(route);

  const appHtml = renderToString(
    <div className="ks-app-shell">
      <SvgSprite />
      <a href="#main-content" className="ks-skip-link">
        Skip to main content
      </a>
      <Navbar currentPage={route} onNavigate={noop} onOpenContactModal={noop} />
      <main id="main-content" tabIndex={-1} className="ks-main">
        {route === 'home' && (
          <Home onNavigate={noop} onOpenProjectModal={noop} onOpenContactModal={noop} />
        )}
        {route === 'about' && <About onNavigate={noop} onOpenContactModal={noop} />}
        {route === 'services' && <Services onNavigate={noop} onOpenContactModal={noop} />}
        {route === 'projects' && (
          <Projects onOpenProjectModal={noop} onOpenContactModal={noop} onNavigate={noop} />
        )}
        {route === 'contact' && <Contact />}
        {route === 'not-found' && <NotFound onNavigate={noop} />}
      </main>
      <Footer onNavigate={noop} />
      <WhatsAppButton />
    </div>
  );

  return {
    route,
    appHtml,
    title: config.title,
    description: config.description,
    canonicalUrl,
    imageUrl: absoluteImageUrl,
    imageAlt: config.imageAlt,
    robotsContent,
    jsonLdString: JSON.stringify(jsonLd),
  };
}
