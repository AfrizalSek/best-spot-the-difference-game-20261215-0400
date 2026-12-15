// Penyerahan entri PASAR MALAM NUSANTARA (best-spot-the-difference-game-20261215-0400).
// Menyalin game/ dan screenshots/ dari samping berkas ini ke direktori keluaran
// (MAKEFUN_OUTPUT_DIR, atau /output di dalam penilai), merapikan izin berkas,
// lalu menulis dossier.json dengan pustaka resmi make.fun di vendor/.
// Jalankan lokal: MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Rapikan izin secara deterministik: direktori 755, berkas 644.
function normalizeModes(dir: string): void {
  chmodSync(dir, 0o755);
  const entries = readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) normalizeModes(path);
    else if (entry.isFile()) chmodSync(path, 0o644);
  }
}
normalizeModes(join(out, 'game'));
normalizeModes(join(out, 'screenshots'));

// Batas penilai kompetisi ini.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json tertulis di ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: dossier ditolak: ' + err.message);
  // Laporan ringkas agar kegagalan mudah dibaca saat uji lokal.
  const shotsDir = join(out, 'screenshots');
  if (existsSync(shotsDir)) {
    for (const name of readdirSync(shotsDir).sort()) {
      const bytes = statSync(join(shotsDir, name)).size;
      console.error(`  screenshots/${name}: ${bytes} bytes (batas ${caps.screenshots?.max_bytes})`);
    }
  }
  process.exitCode = 1;
}
