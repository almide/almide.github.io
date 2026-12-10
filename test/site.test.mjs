import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const read = file => readFile(new URL(file, dist), 'utf8');
const all = (await readdir(dist, { recursive: true })).filter(file => /(^|\/)index\.html$/.test(file));
const html = new Map(await Promise.all(all.map(async file => [file, await read(file)])));
const main = ['', 'story/'].flatMap(page => ['', 'ja/', 'zh/'].map(lang => `${lang}${page}index.html`));
const language = file => file.startsWith('zh/') ? 'zh-Hans' : file.startsWith('ja/') ? 'ja' : 'en';

for (const file of main) {
  test(`${file}: language, metadata and navigation`, () => {
    const source = html.get(file);
    assert.ok(source, 'the page is published');
    assert.ok(source.includes(`<html lang="${language(file)}">`));
    assert.equal((source.match(/<h1\b/g) || []).length, 1);
    assert.ok(source.includes(`rel="canonical" href="https://almide.github.io/${file.replace('index.html', '')}"`));
    assert.equal((source.match(/rel="alternate"/g) || []).length, 4);
    assert.doesNotMatch(source, /noindex/);
    assert.match(source, /<meta property="og:title"/);
    for (const lang of ['en', 'ja', 'zh-Hans']) assert.match(source, new RegExp(`<a [^>]*hreflang="${lang}"`));
    const logo = source.match(/<a class="brand"[^>]* href="([^"]+)"|<a [^>]*href="([^"]+)"[^>]*class="brand"/);
    const home = new URL(logo[1] ?? logo[2], `https://almide.github.io/${file}`).pathname;
    assert.equal(home, `/${file.match(/^(ja|zh)\//)?.[0] ?? ''}`, 'the logo goes to the home page');
    const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size, 'IDs must be unique');
  });
}
for (const [file, source] of html) {
  test(`${file}: every local link, fragment and asset resolves`, async () => {
    for (const [, attr, value] of source.matchAll(/\s(href|src)="([^"]+)"/g)) {
      const url = new URL(value.replaceAll('&amp;', '&'), new URL(file, 'https://almide.github.io/'));
      if (url.host !== 'almide.github.io' || /^\/(docs|playground|almide-dojo)\//.test(url.pathname)) continue;
      let target = decodeURIComponent(url.pathname.slice(1));
      if (!target || target.endsWith('/')) target += 'index.html';
      assert.ok((await stat(new URL(target, dist)).catch(() => null))?.isFile(), `${attr} ${value}`);
      if (url.hash && /\.html$/.test(target)) assert.ok((html.get(target) ?? await read(target)).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${value} fragment`);
    }
  });
}
test('the workshop is not published', () => {
  assert.deepEqual(all.filter(file => file.startsWith('workshop/')), []);
});
test('the three home pages show the same programs and output', () => {
  const code = source => [...source.matchAll(/<pre\b[\s\S]*?<\/pre>/g)].map(m => m[0]);
  assert.deepEqual(code(html.get('ja/index.html')), code(html.get('index.html')));
  assert.deepEqual(code(html.get('zh/index.html')), code(html.get('index.html')));
});
test('the original Almide palette is kept in both stylesheets', async () => {
  const original = JSON.parse(await readFile(new URL('original-palette.json', import.meta.url), 'utf8'));
  const sheets = { 'style.css': await read('style.css'), 'tokens.css': await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8') };
  const blocks = (css, theme) => [...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(([, head, body]) => /--bg:/.test(body) && (theme === 'dark') === /dark|not\(/.test(head)).map(m => m[2]);
  for (const [name, css] of Object.entries(sheets)) for (const theme of ['light', 'dark']) {
    const found = blocks(css, theme);
    assert.equal(found.length, theme === 'dark' ? 2 : 1, `${name} ${theme}`);
    for (const block of found) {
      const tokens = Object.fromEntries([...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2]]));
      for (const key of ['--bg', '--ink', '--muted', '--accent', '--good', '--bad']) if (original[theme][key]) assert.equal(tokens[key], original[theme][key], `${name} ${theme} ${key}`);
    }
  }
});
