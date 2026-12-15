// Builds static/docs/SP140-v2.5-Manual.pdf from the web manual.
//
//   pnpm run pdf
//
// Steps: build the site with Hugo into a temp folder, serve it on localhost,
// open the print view (/print/sp140-manual/, layouts/manual-print.html) in
// Chrome, and print it to PDF. The version and date on the cover come from
// `manual:` in content/docs/sp140-manual/_index.md, so bump those first.
//
// Needs Hugo and Dart Sass on PATH (same as `pnpm dev`) and Google Chrome installed.
// Uses playwright-core, which drives the installed Chrome and downloads nothing.

import { spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'static', 'docs', 'SP140-v2.5-Manual.pdf');
const site = mkdtempSync(join(tmpdir(), 'openppg-manual-'));

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon',
};

function serve(dir) {
  return createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = normalize(join(dir, path));
    if (!file.startsWith(dir + sep) && file !== dir) return res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  });
}

const server = serve(site);
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

try {
  const hugo = spawnSync('hugo', ['--gc', '--baseURL', base, '--destination', site], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
  if (hugo.status !== 0) throw new Error('Hugo build failed. Are Hugo and Dart Sass on PATH?');

  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    await page.goto(`${base}print/sp140-manual/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    // Load every image (some are lazy), then re-encode each as a JPEG of at
    // most 1500 px. Chrome stores WebP and PNG in a PDF losslessly, which makes
    // the file about 20 MB; JPEGs go in as they are. 1500 px is ~200 dpi at
    // full page width. Transparent areas are filled with white first.
    await page.evaluate(async () => {
      const imgs = [...document.images];
      imgs.forEach((img) => { img.loading = 'eager'; });
      await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
      for (const img of imgs) {
        if (!img.naturalWidth) continue;
        const scale = Math.min(1, 1500 / img.naturalWidth);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        img.removeAttribute('srcset');
        img.src = canvas.toDataURL('image/jpeg', 0.85);
        await img.decode().catch(() => {});
      }
    });
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
  } finally {
    await browser.close();
  }
  console.log(`Wrote ${out}`);
} finally {
  server.close();
  rmSync(site, { recursive: true, force: true });
}
