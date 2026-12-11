import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { load, parts, problems, fingerprint } from '../scripts/components.mjs';

const real = await load();

function adoptedAll() {
  const files = new Map(real);
  files.set('components/adopted.json', JSON.stringify(Object.fromEntries(parts(files).map(p => [p.name, fingerprint(files, p.file)]))));
  files.set('pages/index.astro', "---\nimport Hero from '../components/organisms/Hero.astro';\n---\n<Hero />");
  return files;
}
const edit = (change) => { const files = adoptedAll(); change(files); return problems(files); };
const draft = (files, name) => { const a = JSON.parse(files.get('components/adopted.json')); delete a[name]; files.set('components/adopted.json', JSON.stringify(a)); };

test('the component library follows its own rules', () => {
  assert.ok(parts(real).length >= 17);
  assert.deepEqual(problems(real), []);
});
test('a page built only from adopted components passes', () => {
  assert.deepEqual(problems(adoptedAll()), []);
});

const breaks = {
  'a published page uses a draft directly': [f => draft(f, 'Hero'), /published page uses the draft Hero/],
  'a published page uses a draft through a layout': [f => { draft(f, 'Stat'); f.set('layouts/Extra.astro', "---\nimport S from '../components/molecules/Stat.astro';\n---"); f.set('pages/about.astro', "---\nimport E from '../layouts/Extra.astro';\n---"); }, /pages\/about\.astro: a published page uses the draft Stat/],
  'a published page loads a draft with a dynamic import': [f => { draft(f, 'Stat'); f.set('pages/about.astro', "---\nconst S = await import('../components/molecules/Stat.astro');\n---"); }, /published page uses the draft Stat/],
  'an adopted component uses a draft': [f => draft(f, 'Button'), /Hero: adopted, but uses the draft Button/],
  'an adopted component changed': [f => f.set('components/atoms/Button.astro', `${f.get('components/atoms/Button.astro')} `), /Button: changed since it was adopted/],
  'a token changed under an adopted component': [f => f.set('styles/tokens.css', `${f.get('styles/tokens.css')} `), /Button: changed since it was adopted/],
  'a quoted output changed under an adopted component': [f => f.set('evidence/repair.txt', 'x'), /RepairPair: changed since it was adopted/],
  'an atom is built from a molecule': [f => f.set('components/atoms/Logo.astro', "---\nimport S from '../molecules/Stat.astro';\n---"), /atoms cannot be built from molecules/],
  'a component has no specimen': [f => f.delete('components/molecules/Stat.specimen.astro'), /Stat: no specimen/],
  'a component sits outside the levels': [f => f.set('components/Loose.astro', ''), /Loose\.astro: a component lives in/],
  'a colour is written in a component': [f => f.set('components/atoms/Logo.astro', '<style>a{color:#fff}</style>'), /colour is written outside/],
  'a published page loads components by pattern': [f => f.set('pages/about.astro', "---\nconst all = import.meta.glob('../components/**/*.astro');\n---"), /cannot follow/],
  'a published page reaches the workshop': [f => f.set('pages/about.astro', "---\nimport S from '../components/molecules/Stat.specimen.astro';\n---"), /reaches the workshop/],
};
for (const [name, [change, expected]] of Object.entries(breaks)) {
  test(`refused: ${name}`, () => assert.match(edit(change).join('\n'), expected));
}

test('the logo has every shape of the original drawing', async () => {
  const shapes = svg => [...svg.matchAll(/<(?:path|circle)\b[^>]*?(?:\sd="([^"]+)"|\bcx="([^"]+)" cy="([^"]+)" r="([^"]+)")/g)].map(m => m.slice(1).filter(Boolean).join(' ')).sort();
  const read = file => readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  const original = shapes(await read('favicon.svg'));
  assert.equal(original.length, 7);
  assert.deepEqual(shapes(await read('src/components/atoms/Logo.astro')), original);
});
