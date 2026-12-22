import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const read = file => readFile(new URL(file, dist), 'utf8');
const all = (await readdir(dist, { recursive: true })).filter(file => /(^|\/)index\.html$/.test(file));
const html = new Map(await Promise.all(all.map(async file => [file, await read(file)])));
const main = ['', 'about/', 'story/', 'advent/2026/'].flatMap(page => ['', 'ja/', 'zh/'].map(lang => `${lang}${page}index.html`));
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
      if (url.host !== 'almide.github.io' || /^\/(docs|playground|almide-dojo|almide-ui|bonsai-almide)\//.test(url.pathname)) continue;
      let target = decodeURIComponent(url.pathname.slice(1));
      if (!target || target.endsWith('/')) target += 'index.html';
      assert.ok((await stat(new URL(target, dist)).catch(() => null))?.isFile(), `${attr} ${value}`);
      if (url.hash && /\.html$/.test(target)) assert.ok((html.get(target) ?? await read(target)).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${value} fragment`);
    }
  });
}
test('every Advent article is published with its whole text', async () => {
  const root = new URL('../', import.meta.url);
  let count = 0;
  for (const dir of ['advent/2026/', 'zh/advent/2026/']) for (const day of (await readdir(new URL(dir, root))).filter(name => /^day\d\d$/.test(name))) {
    const file = `${dir}${day}/index.html`;
    const source = await readFile(new URL(file, root), 'utf8');
    const page = html.get(file);
    assert.ok(page.includes(source.match(/<div class="wrap post">\n?([\s\S]*?)<p class="postnav">/)[1]), `${file}: the text is changed`);
    const text = markup => markup.replace(/<[^>]+>/g, '').replace(/&#x([0-9a-f]+);/gi, (_, n) => `&#${parseInt(n, 16)};`).replace(/&#39;/g, "'").replace(/&#34;/g, '&quot;').replace(/\s+/g, ' ').trim();
    assert.equal(text(page.match(/<h1\b[\s\S]*?<\/h1>/)[0]), text(source.match(/<h1\b[\s\S]*?<\/h1>/)[0]), file);
    for (const name of ['canonical', 'alternate']) assert.deepEqual([...page.matchAll(new RegExp(`rel="${name}"[^>]*href="([^"]+)"`, 'g'))].map(m => m[1]).sort(), [...source.matchAll(new RegExp(`rel="${name}"[^>]*href="([^"]+)"`, 'g'))].map(m => m[1]).sort(), `${file}: ${name}`);
    assert.doesNotMatch(page, /&amp;(#x?[0-9a-f]+|lt|gt|quot|amp|apos);/i, `${file}: an entity is escaped twice`);
    count += 1;
  }
  for (const dir of ['', 'ja/', 'zh/']) for (const name of ['advent/2026/', 'story/']) assert.doesNotMatch(html.get(`${dir}${name}index.html`), /&amp;(#x?[0-9a-f]+|lt|gt|quot|amp|apos);/i, `${dir}${name}: an entity is escaped twice`);
  assert.ok(count >= 14);
});
test('an Advent article links to the nearest published days', () => {
  for (const dir of ['advent/2026/', 'zh/advent/2026/']) {
    const days = all.filter(file => file.startsWith(dir) && /day\d\d\/index\.html$/.test(file)).sort();
    days.forEach((file, i) => {
      const after = html.get(file).split('</article>').pop();
      const links = [...after.matchAll(/href="([^"]*day\d\d\/)"/g)].map(x => x[1]);
      assert.deepEqual(links, [days[i - 1], days[i + 1]].filter(Boolean).map(x => '/' + x.replace('index.html', '')), file);
    });
  }
});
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
