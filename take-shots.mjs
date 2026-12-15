// Ambil 4 tangkapan layar resmi PASAR MALAM NUSANTARA (1280x720, JPEG <=256 KiB).
// Server statis lokal + Chromium headless via playwright-core.
// Jalankan: node take-shots.mjs

import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');
mkdirSync(shotsDir, { recursive: true });

const require = createRequire(import.meta.url);
let chromium = null;
for (const candidate of [
  join(here, 'node_modules/playwright-core'),
  '/home/hatch/workspace/point-and-click-dev/node_modules/playwright-core',
  '/home/hatch/workspace/best-flight-game/tools/node_modules/playwright-core',
  '/home/hatch/workspace/goals/tactics-game-entry/work/repo/node_modules/playwright-core',
]) {
  try {
    ({ chromium } = require(candidate));
    if (chromium) break;
  } catch { /* coba berikutnya */ }
}
if (!chromium) throw new Error('playwright-core tidak ditemukan');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = createServer((req, res) => {
  const clean = (req.url || '/').split('?')[0];
  const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
  const path = join(gameDir, rel);
  if (!path.startsWith(gameDir) || !existsSync(path) || !statSync(path).isFile()) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'content-type': MIME[extname(path)] || 'application/octet-stream' });
  res.end(readFileSync(path));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await chromium.launch({
  args: ['--no-sandbox'],
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome',
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

const shots = [
  ['cover', '1-cover.jpg'],
  ['level4', '2-kebun-teh.jpg'],
  ['level6', '3-pasar-apung.jpg'],
  ['win', '4-menang.jpg'],
];

for (const [shot, fileName] of shots) {
  await page.goto(`http://127.0.0.1:${port}/?shot=${shot}`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__siap === true, null, { timeout: 15000 });
  await page.waitForTimeout(600);
  const size = await page.evaluate(() => `${window.innerWidth}x${window.innerHeight}`);
  if (size !== '1280x720') throw new Error(`ukuran layar ${size}, harus 1280x720`);
  let quality = 88;
  let image = await page.screenshot({ type: 'jpeg', quality });
  while (image.length > 256 * 1024 && quality > 40) {
    quality -= 8;
    image = await page.screenshot({ type: 'jpeg', quality });
  }
  if (image.length > 256 * 1024) throw new Error(`${fileName} tetap melebihi 256 KiB (${image.length} bytes)`);
  writeFileSync(join(shotsDir, fileName), image);
  console.log(`${fileName}: ${image.length} bytes (mutu ${quality})`);
}

await browser.close();
server.close();
console.log('Empat tangkapan layar selesai.');
