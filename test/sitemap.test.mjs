import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { sitemapUrls, sitemapXml } from '../scripts/build-sitemap.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');

test('sitemap.xml lists every page and nothing else', async () => {
  assert.equal(await read('sitemap.xml'), sitemapXml(await sitemapUrls()),
    'run `node scripts/build-sitemap.mjs` after adding or removing a page');
});

test('robots.txt allows crawling and names both sitemaps', async () => {
  const robots = await read('robots.txt');
  assert.match(robots, /^User-agent: \*$/m);
  assert.doesNotMatch(robots, /^Disallow: \/.+/m);
  assert.match(robots, /^Sitemap: https:\/\/almide\.github\.io\/sitemap\.xml$/m);
  assert.match(robots, /^Sitemap: https:\/\/almide\.github\.io\/docs\/sitemap-index\.xml$/m);
});
