import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrEntryPath = path.join(rootDir, '.prerender-dist', 'entry-prerender.js');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaContent(html, selectorAttr, selectorName, newContent) {
  const escapedContent = escapeHtmlAttr(newContent);
  const pattern = new RegExp(
    `(<meta\\b[^>]*${selectorAttr}=["']${selectorName}["'][^>]*\\bcontent=["'])([^"']*)(["'][^>]*>)`,
    'i'
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing meta tag for ${selectorAttr}="${selectorName}" in dist/index.html`);
  }
  return html.replace(pattern, `$1${escapedContent}$3`);
}

function replaceTagById(html, tag, id, attr, newValue) {
  const escaped = escapeHtmlAttr(newValue);
  const pattern = new RegExp(
    `(<${tag}\\b[^>]*id=["']${id}["'][^>]*\\b${attr}=["'])([^"']*)(["'][^>]*>)`,
    'i'
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing <${tag} id="${id}"> with ${attr} attribute in dist/index.html`);
  }
  return html.replace(pattern, `$1${escaped}$3`);
}

function buildRobotsTxtContent(isStaging, siteOrigin) {
  if (isStaging) {
    return ['User-agent: *', 'Disallow: /', ''].join('\n');
  }
  return [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildSitemapXmlContent(routes, siteOrigin, lastModDate) {
  const priorityMap = {
    home: { path: '/', changefreq: 'weekly', priority: '1.0' },
    about: { path: '/about/', changefreq: 'monthly', priority: '0.8' },
    services: { path: '/services/', changefreq: 'weekly', priority: '0.9' },
    projects: { path: '/projects/', changefreq: 'weekly', priority: '0.9' },
    awards: { path: '/awards/', changefreq: 'monthly', priority: '0.8' },
    gallery: { path: '/gallery/', changefreq: 'weekly', priority: '0.8' },
    contact: { path: '/contact/', changefreq: 'monthly', priority: '0.8' },
  };

  const urlNodes = routes
    .map((route) => {
      const meta = priorityMap[route] || {
        path: `/${route}/`,
        changefreq: 'monthly',
        priority: '0.7',
      };
      return [
        '  <url>',
        `    <loc>${siteOrigin}${meta.path}</loc>`,
        `    <lastmod>${lastModDate}</lastmod>`,
        `    <changefreq>${meta.changefreq}</changefreq>`,
        `    <priority>${meta.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('Client build output dist/index.html not found before prerendering.');
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('SSR build output .prerender-dist/entry-prerender.js not found.');
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { prerenderRoute, VALID_PAGE_ROUTES, IS_STAGING, OFFICIAL_SITE_ORIGIN } = ssrModule;

  // Synchronize robots.txt and sitemap.xml in both public/ and dist/
  const robotsTxt = buildRobotsTxtContent(Boolean(IS_STAGING), OFFICIAL_SITE_ORIGIN);
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  console.log(`Generated robots.txt (IS_STAGING=${Boolean(IS_STAGING)})`);

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = buildSitemapXmlContent(VALID_PAGE_ROUTES, OFFICIAL_SITE_ORIGIN, today);
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`Generated sitemap.xml (${VALID_PAGE_ROUTES.length} routes, lastmod=${today})`);

  const routesToPrerender = [...VALID_PAGE_ROUTES, 'not-found'];
  const routeOutputPaths = {
    home: path.join(distDir, 'index.html'),
    about: path.join(distDir, 'about', 'index.html'),
    services: path.join(distDir, 'services', 'index.html'),
    projects: path.join(distDir, 'projects', 'index.html'),
    awards: path.join(distDir, 'awards', 'index.html'),
    gallery: path.join(distDir, 'gallery', 'index.html'),
    contact: path.join(distDir, 'contact', 'index.html'),
    'not-found': path.join(distDir, '404.html'),
  };

  for (const route of routesToPrerender) {
    const rendered = await prerenderRoute(route);
    let pageHtml = templateHtml;

    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      () => `<title>${escapeHtmlText(rendered.title)}</title>`
    );
    pageHtml = replaceMetaContent(pageHtml, 'name', 'description', rendered.description);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'robots', rendered.robotsContent);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'googlebot', rendered.robotsContent);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'bingbot', rendered.robotsContent);
    pageHtml = replaceTagById(pageHtml, 'link', 'canonical-url', 'href', rendered.canonicalUrl);
    pageHtml = replaceTagById(pageHtml, 'meta', 'og-url', 'content', rendered.canonicalUrl);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:title', rendered.title);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:description', rendered.description);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:image', rendered.imageUrl);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:image:secure_url', rendered.imageUrl);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:image:alt', rendered.imageAlt);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:title', rendered.title);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:description', rendered.description);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:image', rendered.imageUrl);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:image:alt', rendered.imageAlt);

    const safeJsonLd = rendered.jsonLdString.replace(/<\/script/gi, '<\\/script');
    pageHtml = pageHtml.replace(
      /<script id="structured-data-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
      () => `<script id="structured-data-jsonld" type="application/ld+json">\n    ${safeJsonLd}\n    </script>`
    );

    if (route === 'home') {
      const heroWebpMatch = rendered.appHtml.match(/srcSet="(\/assets\/ks_hero_render[^"]+\.webp)"/i);
      if (heroWebpMatch) {
        const heroPreloadTag = `    <link rel="preload" as="image" type="image/webp" href="${escapeHtmlAttr(heroWebpMatch[1])}" fetchpriority="high" />\n`;
        pageHtml = pageHtml.replace('</head>', () => `${heroPreloadTag}  </head>`);
      }
    } else if (route === 'projects' || route === 'gallery' || route === 'awards') {
      const firstCardWebpMatch = rendered.appHtml.match(/srcSet="(\/assets\/[^"]+\.webp)"/i);
      if (firstCardWebpMatch) {
        const cardPreloadTag = `    <link rel="preload" as="image" type="image/webp" href="${escapeHtmlAttr(firstCardWebpMatch[1])}" fetchpriority="high" />\n`;
        pageHtml = pageHtml.replace('</head>', () => `${cardPreloadTag}  </head>`);
      }
    }

    if (!/<div id="root"><\/div>/i.test(pageHtml)) {
      throw new Error('Could not locate <div id="root"></div> mount point in dist/index.html.');
    }
    pageHtml = pageHtml.replace(
      /<div id="root"><\/div>/i,
      () => `<div id="root">${rendered.appHtml}</div>`
    );

    // Verify every local asset referenced in prerendered HTML exists inside dist/
    const assetMatches = pageHtml.match(/(?:href|src|srcSet)="(\/assets\/[^"]+)"/g) || [];
    for (const attrMatch of assetMatches) {
      const relPath = attrMatch.replace(/^(?:href|src|srcSet)="|"/g, '');
      const absAssetPath = path.join(distDir, relPath.slice(1));
      if (!fs.existsSync(absAssetPath)) {
        throw new Error(`Prerendered asset missing from dist/: ${relPath} (route: ${route})`);
      }
    }

    const outPath = routeOutputPaths[route];
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
    console.log(
      `Prerendered ${route === 'not-found' ? '/404.html' : route === 'home' ? '/' : `/${route}/`} -> ${path.relative(rootDir, outPath)} (${rendered.robotsContent})`
    );
  }
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
