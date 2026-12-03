// Tells IndexNow (Bing and the engines that share its feed) which pages exist.
// Run it after a deploy that adds or changes a page: `node scripts/indexnow.mjs`.
// It reads the live sitemaps, so a page is announced only once it is served.
import { readdir } from 'node:fs/promises';

const origin = 'https://almide.github.io';
const root = new URL('../', import.meta.url);

const locs = async url => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
};

const keyFile = (await readdir(root)).find(name => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('no IndexNow key file (32 hex characters, .txt) in the repository root');

const docsSitemaps = await locs(`${origin}/docs/sitemap-index.xml`);
const urlList = (await Promise.all([`${origin}/sitemap.xml`, ...docsSitemaps].map(locs))).flat();

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(origin).host,
    key: keyFile.slice(0, -4),
    keyLocation: `${origin}/${keyFile}`,
    urlList,
  }),
});
console.log(`IndexNow: ${urlList.length} pages, HTTP ${response.status}`);
if (!response.ok) process.exitCode = 1;
