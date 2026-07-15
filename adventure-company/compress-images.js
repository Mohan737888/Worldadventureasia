/**
 * compress-images.js  (v2 — Windows-safe)
 * Generates optimised WebP versions alongside the original PNGs.
 * WebP files are used by the app via <picture> or direct src.
 * Original PNGs are kept untouched as fallbacks.
 *
 * Run: node compress-images.js
 */

import sharp from "sharp";
import { stat, writeFile } from "fs/promises";
import { join, basename, extname } from "path";
import { fileURLToPath } from "url";

const ASSETS_DIR = join(
  fileURLToPath(new URL(".", import.meta.url)),
  "src",
  "assets"
);

const targets = [
  { file: "Spicecamp.png",        webpQ: 80 },
  { file: "Arriba.png",           webpQ: 80 },
  { file: "third.png",            webpQ: 80 },
  { file: "Mandavar.png",         webpQ: 80 },
  { file: "five.png",             webpQ: 80 },
  { file: "bridge.png",           webpQ: 80 },
  { file: "logo.png",             webpQ: 90, lossless: true },
  { file: "towers.png",           webpQ: 82 },
  { file: "climbing.png",         webpQ: 82 },
  { file: "KidsAdventurepark.png",webpQ: 80 },
  { file: "Netcourse.png",        webpQ: 82 },
  { file: "Ropecourse.png",       webpQ: 82 },
  { file: "Zipline.png",          webpQ: 82 },
  { file: "hero.png",             webpQ: 85 },
];

async function getKB(p) {
  try { return ((await stat(p)).size / 1024).toFixed(1); }
  catch { return null; }
}

async function run() {
  console.log("\n🚀  Zipline Asia — WebP Image Generation\n");
  let totalOrigKB = 0;
  let totalWebpKB = 0;

  for (const { file, webpQ, lossless } of targets) {
    const input  = join(ASSETS_DIR, file);
    const name   = basename(file, extname(file));
    const output = join(ASSETS_DIR, `${name}.webp`);

    const origKB = await getKB(input);
    if (!origKB) { console.warn(`  ⚠  ${file} not found`); continue; }

    try {
      const buf = await sharp(input)
        .webp({ quality: webpQ, lossless: !!lossless, effort: 5 })
        .toBuffer();

      await writeFile(output, buf);

      const webpKB = await getKB(output);
      const saved  = (origKB - webpKB).toFixed(1);
      const pct    = ((1 - webpKB / origKB) * 100).toFixed(0);

      totalOrigKB += parseFloat(origKB);
      totalWebpKB += parseFloat(webpKB);

      console.log(
        `  ✅  ${file.padEnd(26)} ${String(origKB + " KB").padStart(10)}  →  WebP: ${String(webpKB + " KB").padEnd(10)}  (saved ${saved} KB / ${pct}%)`
      );
    } catch (err) {
      console.error(`  ❌  ${file}  —  ${err.message}`);
    }
  }

  const totalSaved = (totalOrigKB - totalWebpKB) / 1024;
  console.log(`\n✨  Total: ${(totalOrigKB/1024).toFixed(1)} MB  →  ${(totalWebpKB/1024).toFixed(1)} MB  (saved ~${totalSaved.toFixed(1)} MB)\n`);
}

run();
