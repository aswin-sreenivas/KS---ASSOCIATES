import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import lighthouse from 'lighthouse';
import { chromium } from 'playwright';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const ARTIFACT_DIR =
  process.env.QA_ARTIFACT_DIR ||
  path.join(ROOT_DIR, '.aistudio', 'artifacts', 'brain', '15b755b4-d48a-4eea-a9ea-fb2d455ba07b');
const REPORT_FILE = process.argv[2] || 'lighthouse-report.json';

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
        const isAsset = reqPath.startsWith('/assets/');
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
          'Cache-Control': isAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=300',
        });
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

const TARGET_ROUTES = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about/' },
  { name: 'services', path: '/services/' },
  { name: 'projects', path: '/projects/' },
  { name: 'awards', path: '/awards/' },
  { name: 'gallery', path: '/gallery/' },
  { name: 'contact', path: '/contact/' },
];

async function waitForDevTools(port, timeoutMs = 15000) {
  const url = `http://127.0.0.1:${port}/json/version`;
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Wait for Chrome DevTools
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Chrome DevTools did not respond at ${url}`);
}

async function runAuditForUrl(url, port) {
  const result = await lighthouse(url, {
    port,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'mobile',
    screenEmulation: {
      mobile: true,
      width: 412,
      height: 823,
      deviceScaleFactor: 1.75,
      disabled: false,
    },
  });

  const lhr = result.lhr;
  const scores = {
    performance: Math.round((lhr.categories.performance.score || 0) * 100),
    accessibility: Math.round((lhr.categories.accessibility.score || 0) * 100),
    bestPractices: Math.round((lhr.categories['best-practices'].score || 0) * 100),
    seo: Math.round((lhr.categories.seo.score || 0) * 100),
  };

  const failingAudits = Object.values(lhr.audits)
    .filter(
      (a) =>
        a.score !== null &&
        a.score < 0.9 &&
        a.scoreDisplayMode !== 'notApplicable' &&
        a.scoreDisplayMode !== 'informative'
    )
    .map((a) => ({
      id: a.id,
      title: a.title,
      score: a.score,
      displayValue: a.displayValue || '',
    }));

  const metrics = {
    fcp: lhr.audits['first-contentful-paint']?.displayValue || '',
    lcp: lhr.audits['largest-contentful-paint']?.displayValue || '',
    tbt: lhr.audits['total-blocking-time']?.displayValue || '',
    cls: lhr.audits['cumulative-layout-shift']?.displayValue || '',
    si: lhr.audits['speed-index']?.displayValue || '',
  };

  return { url, scores, metrics, failingAudits };
}

async function main() {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
  const { server, baseUrl } = await startDistServer(0);

  const debugPort = 9223;
  const userDataDir = fs.mkdtempSync('/tmp/lh-chrome-');
  const browserProcess = spawn(
    chromium.executablePath(),
    [
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      '--headless=new',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
    ],
    { stdio: 'ignore' }
  );

  try {
    await waitForDevTools(debugPort);

    const results = [];
    for (const route of TARGET_ROUTES) {
      const audit = await runAuditForUrl(`${baseUrl}${route.path}`, debugPort);
      results.push({ route: route.name, ...audit });
    }

    const outPath = path.join(ARTIFACT_DIR, REPORT_FILE);
    fs.writeFileSync(outPath, JSON.stringify(results, null, 2), 'utf8');
    console.log(JSON.stringify(results, null, 2));
  } finally {
    browserProcess.kill('SIGKILL');
    server.close();
    await new Promise((r) => setTimeout(r, 250));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Ignore temporary Chrome profile lock cleanup errors
    }
  }
}

main().catch((err) => {
  console.error('Lighthouse audit failed:', err);
  process.exit(1);
});
