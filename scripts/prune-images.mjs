// Runs after `astro build`. Astro copies every original photo from src/assets into
// dist/_astro, even though pages only use the resized WebP versions (and the
// 1200px JPG social previews). This removes any image in dist/_astro that no
// page, stylesheet or script refers to, so the deploy stays small.
import { readdir, readFile, stat, unlink } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const textExt = new Set(['.html', '.xml', '.css', '.js', '.mjs', '.json', '.txt', '.webmanifest', '.yml', '.svg']);
const imageExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(dist);
let corpus = '';
for (const f of files) if (textExt.has(extname(f).toLowerCase())) corpus += await readFile(f, 'utf8');

let removed = 0;
let bytes = 0;
for (const f of files) {
  if (!f.includes('/_astro/') || !imageExt.has(extname(f).toLowerCase())) continue;
  if (corpus.includes(basename(f))) continue;
  bytes += (await stat(f)).size;
  await unlink(f);
  removed++;
}
console.log(`prune-images: removed ${removed} unreferenced images (${(bytes / 1048576).toFixed(1)} MB)`);
