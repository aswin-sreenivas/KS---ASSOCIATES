import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const ARTIFACT_DIR =
  process.env.QA_ARTIFACT_DIR ||
  path.join(ROOT_DIR, '.aistudio', 'artifacts', 'brain', '15b755b4-d48a-4eea-a9ea-fb2d455ba07b');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function startDistServer(port = 0) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST_DIR, reqPath);

      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
        const dirIndex = path.join(DIST_DIR, reqPath, 'index.html');
        if (fs.existsSync(dirIndex)) {
          filePath = dirIndex;
        }
      }

      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        const notFoundPath = path.join(DIST_DIR, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(notFoundPath).pipe(res);
      }
    });

    server.on('error', reject);
    server.listen(port, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about/' },
  { name: 'services', path: '/services/' },
  { name: 'projects', path: '/projects/' },
  { name: 'awards', path: '/awards/' },
  { name: 'gallery', path: '/gallery/' },
  { name: 'contact', path: '/contact/' },
  { name: 'not-found', path: '/nonexistent-route-check/' },
];

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 360, height: 740 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 414, height: 896 },
  { width: 430, height: 932 },
  { width: 600, height: 900 },
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1600, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
];

function resolveChromiumExecutable() {
  const defaultPath = chromium.executablePath();
  if (defaultPath && fs.existsSync(defaultPath)) {
    return defaultPath;
  }
  const candidates = [
    '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
  ];
  if (fs.existsSync('/ms-playwright')) {
    for (const entry of fs.readdirSync('/ms-playwright')) {
      if (entry.startsWith('chromium_headless_shell-')) {
        candidates.push(
          path.join('/ms-playwright', entry, 'chrome-headless-shell-linux64', 'chrome-headless-shell')
        );
      } else if (entry.startsWith('chromium-')) {
        candidates.push(path.join('/ms-playwright', entry, 'chrome-linux', 'chrome'));
      }
    }
  }
  return candidates.find((p) => fs.existsSync(p));
}

async function main() {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
  const { server, baseUrl } = await startDistServer(0);

  const report = {
    executedAt: new Date().toISOString(),
    baseUrl,
    routes: [],
    overflowChecks: [],
    interactions: [],
    consoleErrors: [],
    pageErrors: [],
    failedLocalRequests: [],
    screenshots: [],
    summary: { passed: 0, failed: 0 },
  };

  const recordCheck = (list, item) => {
    list.push(item);
    if (item.passed) report.summary.passed += 1;
    else report.summary.failed += 1;
  };

  let browser;
  try {
    const executablePath = resolveChromiumExecutable();
    browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
      args: ['--no-sandbox'],
    });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        report.consoleErrors.push({ url: page.url(), text: msg.text() });
      }
    });
    page.on('pageerror', (err) => {
      report.pageErrors.push({ url: page.url(), message: err.message });
    });
    page.on('requestfailed', (req) => {
      const url = req.url();
      const failure = req.failure()?.errorText || 'unknown';
      if (url.startsWith(baseUrl) && failure !== 'net::ERR_ABORTED') {
        report.failedLocalRequests.push({ url, failure });
      }
    });

    const gotoPage = async (targetPath) => {
      const res = await page.goto(`${baseUrl}${targetPath}`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts?.ready).catch(() => {});
      await page.waitForTimeout(300);
      return res;
    };

    // 1. Route checks + Desktop screenshots
    for (const route of ROUTES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      const res = await gotoPage(route.path);

      const title = await page.title();
      const h1Text = await page.locator('h1').first().textContent();
      const brokenImages = await page.evaluate(async () => {
        const totalH = document.body.scrollHeight;
        for (let y = 0; y <= totalH; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 80));
        }
        await new Promise((r) => setTimeout(r, 500));
        const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
          if (img.closest('[aria-hidden="true"]')) return false;
          const rect = img.getBoundingClientRect();
          return rect.right >= 0 && rect.left <= window.innerWidth;
        });
        return imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'));
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);

      const shotPath = path.join(ARTIFACT_DIR, `qa_${route.name}_1440.png`);
      await page.screenshot({ path: shotPath, fullPage: true });
      report.screenshots.push(shotPath);

      const expectedStatus = route.name === 'not-found' ? 404 : 200;
      recordCheck(report.routes, {
        route: route.path,
        status: res?.status() ?? null,
        expectedStatus,
        title,
        h1: h1Text?.trim() || '',
        brokenImages,
        passed:
          res?.status() === expectedStatus &&
          Boolean(title) &&
          Boolean(h1Text?.trim()) &&
          brokenImages.length === 0,
      });
    }

    // Mobile home screenshot
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoPage('/');
    const mobileShot = path.join(ARTIFACT_DIR, 'qa_home_375.png');
    await page.screenshot({ path: mobileShot, fullPage: true });
    report.screenshots.push(mobileShot);

    // 2. Responsive horizontal overflow across all 16 viewports & 5 core routes
    for (const route of ROUTES.filter((r) => r.name !== 'not-found')) {
      await page.setViewportSize(VIEWPORTS[0]);
      await gotoPage(route.path);
      for (const vp of VIEWPORTS) {
        await page.setViewportSize(vp);
        await page.waitForTimeout(60);
        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        const overflow = metrics.scrollWidth > metrics.innerWidth;
        recordCheck(report.overflowChecks, {
          route: route.path,
          viewport: `${vp.width}x${vp.height}`,
          scrollWidth: metrics.scrollWidth,
          innerWidth: metrics.innerWidth,
          passed: !overflow,
        });
      }
    }

    // 3. Interactive tests
    // 3a. Mobile menu drawer open/close + navigation
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoPage('/');
    await page.getByRole('button', { name: 'Open Navigation Menu' }).click();
    const drawerLocator = page.locator('#mobile-nav-drawer');
    const mobileDrawerVisible = await drawerLocator.isVisible();
    await drawerLocator.getByRole('link', { name: 'Projects' }).click();
    await page.waitForTimeout(300);
    const navigatedToProjects = page.url().includes('/projects');
    recordCheck(report.interactions, {
      name: 'Mobile Drawer & Navigation',
      mobileDrawerVisible,
      navigatedToProjects,
      passed: mobileDrawerVisible && navigatedToProjects,
    });

    // 3b. Projects filters + ProjectLightbox modal + zoom + next/prev + close
    await page.setViewportSize({ width: 1280, height: 800 });
    await gotoPage('/projects/');
    const initialCards = await page.locator('article.ks-card').count();
    await page.getByRole('button', { name: 'Road & Site Surveys' }).click();
    const surveyCards = await page.locator('article.ks-card').count();
    await page.getByRole('button', { name: 'All Projects' }).click();
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 5000 });
    const dialogVisible = await page.getByRole('dialog').isVisible();
    await page.getByRole('button', { name: 'Next Project' }).click();
    await page.getByRole('button', { name: 'Zoom In' }).click();
    await page.getByRole('button', { name: 'Reset Zoom' }).click();
    await page.getByRole('button', { name: 'Close project modal' }).click();
    await page.getByRole('dialog').waitFor({ state: 'hidden', timeout: 5000 });
    const dialogClosed = !(await page.getByRole('dialog').isVisible());
    recordCheck(report.interactions, {
      name: 'Projects Filters & Lightbox',
      initialCards,
      surveyCards,
      dialogVisible,
      dialogClosed,
      passed:
        initialCards >= 4 &&
        surveyCards >= 1 &&
        surveyCards < initialCards &&
        dialogVisible &&
        dialogClosed,
    });

    // 3c. Home Clients & Awards marquee Pause/Resume & Selmec 2026 PDF Inspection Modal
    await gotoPage('/');
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    const homeResumeVisible = await page.getByRole('button', { name: 'Resume', exact: true }).isVisible();
    await page.locator('#certificates-awards-section button').filter({ hasText: /Verify PDF|Inspect Official Record|Inspect/ }).first().click();
    await page.waitForTimeout(200);
    const certModalOpen = await page.getByRole('dialog').isVisible();
    const selmecPdfLinkVisible = await page
      .getByRole('dialog')
      .locator('a[href*="selmec_20261209_0001_cf2ceb21.pdf"]')
      .first()
      .isVisible();
    await page.getByRole('button', { name: 'Close inspection dialog' }).click();
    await page.waitForTimeout(150);
    const certModalClosed = !(await page.getByRole('dialog').isVisible());
    recordCheck(report.interactions, {
      name: 'Home Clients & Awards Marquee & Selmec PDF Modal',
      homeResumeVisible,
      certModalOpen,
      selmecPdfLinkVisible,
      certModalClosed,
      passed: homeResumeVisible && certModalOpen && selmecPdfLinkVisible && certModalClosed,
    });

    // 3d. About ClientsSection marquee Pause/Resume
    await gotoPage('/about/');
    await page.getByRole('button', { name: 'Pause Showcase' }).click();
    const resumeShowcaseVisible = await page.getByRole('button', { name: 'Resume Showcase' }).isVisible();
    recordCheck(report.interactions, {
      name: 'About Clients Marquee Pause/Resume',
      resumeShowcaseVisible,
      passed: resumeShowcaseVisible,
    });

    // 3e. Contact page WhatsAppDirectDesk validation + Copy Brief
    await gotoPage('/contact/');
    await page.getByRole('link', { name: /send via whatsapp/i }).click();
    const validationAlert = await page.locator('[role="alert"]').first().textContent();
    await page.locator('input[name="fullName"]').fill('Test Engineer');
    await page.locator('input[name="phone"]').fill('9876543210');
    await page.locator('input[name="location"]').fill('Calicut');
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: baseUrl });
    await page.getByRole('button', { name: 'Copy Brief' }).click();
    await page.getByRole('button', { name: 'Copied Brief' }).waitFor({ state: 'visible', timeout: 5000 });
    const copyFeedbackVisible = await page.getByRole('button', { name: 'Copied Brief' }).isVisible();
    recordCheck(report.interactions, {
      name: 'Contact Form Validation & Copy Brief',
      validationAlert: validationAlert?.trim() || '',
      copyFeedbackVisible,
      passed: Boolean(validationAlert && validationAlert.length > 5) && copyFeedbackVisible,
    });

    // 3f. Awards filters + inspection modal
    await page.setViewportSize({ width: 1280, height: 800 });
    await gotoPage('/awards/');
    const allAwardsCount = await page.locator('article.ks-card').count();
    await page.getByRole('button', { name: /Testimonials/i }).click();
    const testimonialCards = await page.locator('article.ks-card').count();
    await page.getByRole('button', { name: /All Records/i }).click();
    await page.getByRole('button', { name: 'Inspect Official Record' }).click();
    await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 5000 });
    const awardsModalOpen = await page.getByRole('dialog').isVisible();
    await page.getByRole('button', { name: 'Close inspection dialog' }).click();
    await page.getByRole('dialog').waitFor({ state: 'hidden', timeout: 5000 });
    const awardsModalClosed = !(await page.getByRole('dialog').isVisible());
    recordCheck(report.interactions, {
      name: 'Awards Filters & Inspection Modal',
      allAwardsCount,
      testimonialCards,
      awardsModalOpen,
      awardsModalClosed,
      passed:
        allAwardsCount >= 4 &&
        testimonialCards >= 1 &&
        testimonialCards < allAwardsCount &&
        awardsModalOpen &&
        awardsModalClosed,
    });

    // 3g. Gallery filters + interactive image lightbox + zoom + next/prev + close
    await gotoPage('/gallery/');
    const allGalleryCount = await page.locator('article.ks-card').count();
    await page.getByRole('button', { name: /3D Elevations/i }).click();
    const elevationCards = await page.locator('article.ks-card').count();
    await page.getByRole('button', { name: /All Visuals/i }).click();
    await page.getByRole('button', { name: 'View Image' }).first().click();
    await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 5000 });
    const galleryLightboxOpen = await page.getByRole('dialog').isVisible();
    await page.getByRole('button', { name: 'Next gallery image' }).click();
    await page.getByRole('button', { name: 'Zoom In' }).click();
    await page.getByRole('button', { name: 'Reset Zoom' }).click();
    await page.getByRole('button', { name: 'Close gallery viewer' }).click();
    await page.getByRole('dialog').waitFor({ state: 'hidden', timeout: 5000 });
    const galleryLightboxClosed = !(await page.getByRole('dialog').isVisible());
    recordCheck(report.interactions, {
      name: 'Gallery Filters & Lightbox Viewer',
      allGalleryCount,
      elevationCards,
      galleryLightboxOpen,
      galleryLightboxClosed,
      passed:
        allGalleryCount >= 8 &&
        elevationCards >= 1 &&
        elevationCards < allGalleryCount &&
        galleryLightboxOpen &&
        galleryLightboxClosed,
    });

    // 3h. Global Consultation Modal via Home Hero CTA
    await gotoPage('/');
    await page.getByRole('button', { name: 'Discuss Your Project' }).click();
    await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 5000 });
    const enquiryModalOpen = await page.getByRole('dialog').isVisible();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('dialog').waitFor({ state: 'hidden', timeout: 5000 });
    const enquiryModalClosed = !(await page.getByRole('dialog').isVisible());
    recordCheck(report.interactions, {
      name: 'Global Consultation Modal',
      enquiryModalOpen,
      enquiryModalClosed,
      passed: enquiryModalOpen && enquiryModalClosed,
    });

    // 3i. Hidden Admin access via Footer link, Ctrl+Shift+A shortcut & Google Login Gate verification
    await gotoPage('/');
    await page.getByRole('link', { name: 'Administrator Portal Login' }).click();
    await page.getByRole('heading', { name: /Admin Login/i }).waitFor({ state: 'visible', timeout: 5000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    const adminUrlMatched = page.url().includes('/admin');
    const googleSignInBtnVisible = await page.getByRole('button', { name: /Sign in with Google/i }).isVisible();
    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute('content');
    const adminDesktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    const adminShot = path.join(ARTIFACT_DIR, 'qa_admin_1440.png');
    await page.screenshot({ path: adminShot, fullPage: true });
    report.screenshots.push(adminShot);
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(100);
    const adminMobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    // Also verify Ctrl+Shift+A shortcut from homepage
    await gotoPage('/');
    await page.keyboard.press('Control+Shift+A');
    await page.getByRole('heading', { name: /Admin Login/i }).waitFor({ state: 'visible', timeout: 5000 });
    const shortcutNavigatedToAdmin = page.url().includes('/admin');
    recordCheck(report.interactions, {
      name: 'Hidden Admin Login Portal & Access Gate',
      adminUrlMatched,
      googleSignInBtnVisible,
      robotsMeta,
      adminDesktopOverflow,
      adminMobileOverflow,
      shortcutNavigatedToAdmin,
      passed:
        adminUrlMatched &&
        googleSignInBtnVisible &&
        robotsMeta === 'noindex, nofollow' &&
        !adminDesktopOverflow &&
        !adminMobileOverflow &&
        shortcutNavigatedToAdmin,
    });

    const reportPath = path.join(ARTIFACT_DIR, 'playwright-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');

    console.log(
      JSON.stringify(
        {
          passed: report.summary.passed,
          failed: report.summary.failed,
          totalRoutesChecked: report.routes.length,
          totalViewportChecks: report.overflowChecks.length,
          totalInteractionChecks: report.interactions.length,
          consoleErrors: report.consoleErrors.length,
          pageErrors: report.pageErrors.length,
          failedLocalRequests: report.failedLocalRequests.length,
          failedChecks: [
            ...report.routes.filter((x) => !x.passed),
            ...report.overflowChecks.filter((x) => !x.passed),
            ...report.interactions.filter((x) => !x.passed),
          ],
          consoleErrorDetails: report.consoleErrors,
          pageErrorDetails: report.pageErrors,
          screenshots: report.screenshots,
          reportPath,
        },
        null,
        2
      )
    );

    if (report.summary.failed > 0 || report.pageErrors.length > 0 || report.failedLocalRequests.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('Playwright QA failed:', err);
  process.exit(1);
});
