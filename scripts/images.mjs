// Resized WebP copies of the site's photos and screenshots, plus the size of every image.
// Runs before `next dev` and `next build` (see package.json).
//   in:  public/profile.jpg, public/projects/*, public/images/blog/**
//   out: public/images/opt/<name>-<hash>-<width>.webp and src/data/images.json (both git-ignored)
// The hash comes from the file's bytes, so replacing an image always changes its URL and
// the one-month browser cache on /images/ (AGENTS.md) can never serve an old copy.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC = path.join(ROOT, 'public');
const OUT = path.join(PUBLIC, 'images', 'opt');
const MANIFEST = path.join(ROOT, 'src', 'data', 'images.json');
const QUALITY = 78;
// Bump when the encoding settings change, so the file names change too.
const SETTINGS = `webp-q${QUALITY}-v1`;
const WIDTHS = [400, 800, 1280];
const PROFILE_WIDTHS = [64, 128, 256, 400];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])),
  );
  return nested.flat();
}

const sources = [
  path.join(PUBLIC, 'profile.jpg'),
  ...(await walk(path.join(PUBLIC, 'projects'))),
  ...(await walk(path.join(PUBLIC, 'images', 'blog'))),
].filter((f) => /\.(jpe?g|png|svg)$/i.test(f));

await mkdir(OUT, { recursive: true });
const manifest = {};
const keep = new Set();
let written = 0;

for (const file of sources.sort()) {
  const url = `/${path.relative(PUBLIC, file).split(path.sep).join('/')}`;
  const bytes = await readFile(file);
  const { width, height } = await sharp(bytes).metadata();
  const entry = { width, height };
  if (!/\.svg$/i.test(file)) {
    const hash = createHash('sha256').update(SETTINGS).update(bytes).digest('hex').slice(0, 10);
    const name = url.replace(/^\/(images\/)?/, '').replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    entry.base = `/images/opt/${name}-${hash}`;
    entry.widths = (url === '/profile.jpg' ? PROFILE_WIDTHS : WIDTHS).filter((w) => w <= width);
    for (const w of entry.widths) {
      const out = path.join(PUBLIC, `${entry.base}-${w}.webp`);
      keep.add(path.basename(out));
      if (existsSync(out)) continue;
      await sharp(bytes).resize({ width: w }).webp({ quality: QUALITY, effort: 5 }).toFile(out);
      written += 1;
    }
  }
  manifest[url] = entry;
}

for (const f of await readdir(OUT)) if (!keep.has(f)) await rm(path.join(OUT, f));
const json = `${JSON.stringify(manifest, null, 2)}\n`;
// Leave an unchanged file alone so `next dev` does not reload for nothing.
if (!existsSync(MANIFEST) || (await readFile(MANIFEST, 'utf8')) !== json) await writeFile(MANIFEST, json);
console.log(`[images] ${Object.keys(manifest).length} images, ${keep.size} variants (${written} new)`);
