// Writes sitemap.xml with one entry for every index.html in the repository and
// every page built from src/pages in the three languages.
// Run it after adding or removing a page: `node scripts/build-sitemap.mjs`.
// test/sitemap.test.mjs fails when sitemap.xml and the pages disagree.
import { readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const origin = 'https://almide.github.io/';
const skipped = new Set(['node_modules', 'test-results', 'fonts', 'scripts', 'test', 'src', 'dist']);

async function pages(dir = '') {
  const found = [];
  for (const entry of await readdir(new URL(dir || './', root), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || skipped.has(entry.name)) continue;
    if (entry.isDirectory()) found.push(...await pages(`${dir}${entry.name}/`));
    else if (entry.name === 'index.html') found.push(dir);
  }
  return found;
}

async function built() {
  const base = new URL('src/pages/[...lang]/', root);
  const found = (await readdir(base, { recursive: true })).filter(file => /(^|\/)index\.astro$/.test(file) && !file.includes('['));
  return found.flatMap(file => ['', 'ja/', 'zh/'].map(prefix => prefix + file.replace(/index\.astro$/, '')));
}

export async function sitemapUrls() {
  return [...new Set([...await pages(), ...await built()])].sort().map(path => origin + path);
}

export function sitemapXml(urls) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(url => `  <url><loc>${url}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const urls = await sitemapUrls();
  await writeFile(new URL('sitemap.xml', root), sitemapXml(urls));
  console.log(`sitemap.xml: ${urls.length} pages`);
}
