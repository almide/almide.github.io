import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const read = file => readFile(new URL(file, dist), 'utf8');
const data = source => [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));

test('the home and about pages say what Almide is, in data and in the description', async () => {
  for (const lang of ['', 'ja/', 'zh/']) for (const page of ['', 'about/']) {
    const source = await read(`${lang}${page}index.html`);
    const [found] = data(source);
    const node = found['@graph'].find(n => n['@type'] === 'SoftwareSourceCode');
    assert.ok(source.includes(`<meta name="description" content="${node.description}"`));
    assert.match(node.description, /WebAssembly/);
  }
});
test('every question in the data is on the page', async () => {
  for (const lang of ['', 'ja/', 'zh/']) {
    const source = await read(`${lang}about/index.html`);
    const faq = data(source)[0]['@graph'].find(n => n['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 7);
    for (const q of faq.mainEntity) assert.ok(source.includes(`>${q.name}</h2>`), q.name);
  }
});
test('every published Advent article carries article data', async () => {
  for (const dir of ['advent/2026/', 'zh/advent/2026/']) for (const day of (await readdir(new URL(dir, dist))).filter(n => /^day\d\d$/.test(n))) {
    const [found] = data(await read(`${dir}${day}/index.html`));
    assert.equal(found['@type'], 'TechArticle');
    assert.equal(found.url, `https://almide.github.io/${dir}${day}/`);
  }
});
test('llms.txt is served at the root and says the same thing as the site', async () => {
  const text = await read('llms.txt');
  assert.match(text, /^# Almide\n\n> /);
  assert.match(text, /statically typed programming language/);
});
