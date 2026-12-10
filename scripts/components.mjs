import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const levels = ['atoms', 'molecules', 'organisms'];
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch|lab)a?\(/i;
const shared = ['styles/tokens.css', 'styles/base.css'];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  return nested.flat().sort();
}

export async function load(src = path.join(site, 'src')) {
  const files = new Map();
  for (const file of await walk(src)) {
    if (/\.(astro|ts|css|json|txt|almd)$/.test(file)) files.set(path.relative(src, file), await readFile(file, 'utf8'));
  }
  return files;
}

export function imports(files, file) {
  const source = files.get(file) ?? '';
  const found = [...source.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)['"](\.[^'"]+)['"]/g)].map(m => m[1].replace(/\?.*$/, ''));
  return found.map(spec => {
    const base = path.normalize(path.join(path.dirname(file), spec));
    return [base, `${base}.ts`, `${base}/index.ts`].find(f => files.has(f)) ?? base;
  });
}

export function reach(files, start) {
  const seen = new Set();
  const queue = [start];
  while (queue.length) for (const next of imports(files, queue.pop())) if (!seen.has(next)) { seen.add(next); queue.push(next); }
  return seen;
}

const part = file => {
  const m = file.match(/^components\/(atoms|molecules|organisms)\/(\w+)\.astro$/);
  return m && { level: m[1], name: m[2], file };
};
export const parts = files => [...files.keys()].map(part).filter(Boolean);

export function fingerprint(files, file) {
  const hash = createHash('sha256');
  for (const f of [file, ...reach(files, file), ...shared].filter((f, i, all) => all.indexOf(f) === i).sort()) hash.update(`${f}\0${files.get(f)}\0`);
  return hash.digest('hex').slice(0, 16);
}

export function problems(files) {
  const out = [];
  const adopted = JSON.parse(files.get('components/adopted.json'));
  const all = parts(files);
  const byName = new Map(all.map(p => [p.name, p]));
  if (byName.size !== all.length) out.push('two components share a name');
  for (const file of files.keys()) {
    if (/^components\/.*\.astro$/.test(file) && !part(file) && !/^components\/(atoms|molecules|organisms)\/\w+\.specimen\.astro$/.test(file)) out.push(`${file}: a component lives in atoms, molecules or organisms`);
    if (/\.(astro|css)$/.test(file) && file !== 'styles/tokens.css') {
      const css = file.endsWith('.css') ? files.get(file) : [...files.get(file).matchAll(/<style[^>]*>([\s\S]*?)<\/style>|\bstyle=("[^"]*"|\{[^}]*\})/g)].map(m => m[1] ?? m[2]).join('\n');
      if (raw.test(css)) out.push(`${file}: a colour is written outside styles/tokens.css`);
    }
  }
  for (const p of all) {
    if (!files.has(p.file.replace(/\.astro$/, '.specimen.astro'))) out.push(`${p.name}: no specimen, so the catalog cannot show it`);
    for (const used of imports(files, p.file).map(part).filter(Boolean)) {
      if (levels.indexOf(used.level) >= levels.indexOf(p.level)) out.push(`${p.name}: ${p.level} cannot be built from ${used.level} (${used.name})`);
    }
    if (p.name in adopted) {
      for (const used of [...reach(files, p.file)].map(part).filter(Boolean)) if (!(used.name in adopted)) out.push(`${p.name}: adopted, but uses the draft ${used.name}`);
      if (adopted[p.name] !== fingerprint(files, p.file)) out.push(`${p.name}: changed since it was adopted; look at it again and run npm run adopt -- ${p.name}`);
    }
  }
  for (const name of Object.keys(adopted)) if (!byName.has(name)) out.push(`${name}: adopted, but there is no such component`);
  for (const page of files.keys()) {
    if (!/^pages\/.*\.(astro|ts|md|mdx)$/.test(page) || page.startsWith('pages/workshop/')) continue;
    for (const used of [page, ...reach(files, page)]) if (/import\.meta\.glob(?![^;]*\/advent\/2026\/day\*\/index\.html)|import\.meta\.glob[^;]*components|from\s*['"](?!\.|node:|astro)[^'"]*components/.test(files.get(used) ?? '')) out.push(`${page}: ${used} loads files in a way the check cannot follow`);
    for (const used of reach(files, page)) {
      const p = part(used);
      if (p && !(p.name in adopted)) out.push(`${page}: a published page uses the draft ${p.name}`);
      if (/\.specimen\.astro$/.test(used) || used.startsWith('pages/workshop/') || used === 'lib/registry.ts') out.push(`${page}: a published page reaches the workshop (${used})`);
    }
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = await load();
  const names = process.argv.slice(2);
  const known = new Map(parts(files).map(p => [p.name, p]));
  const adopted = JSON.parse(files.get('components/adopted.json'));
  if (!names.length) {
    for (const p of known.values()) console.log(`${p.name in adopted ? 'adopted' : 'draft  '}  ${p.level}/${p.name}`);
  } else {
    for (const name of names) {
      if (!known.has(name)) throw new Error(`no component named ${name}`);
      adopted[name] = fingerprint(files, known.get(name).file);
    }
    const sorted = Object.fromEntries(Object.entries(adopted).sort(([a], [b]) => a.localeCompare(b)));
    files.set('components/adopted.json', JSON.stringify(sorted));
    const left = problems(files);
    if (left.length) { console.error(left.join('\n')); process.exit(1); }
    await writeFile(path.join(site, 'src/components/adopted.json'), `${JSON.stringify(sorted, null, 2)}\n`);
    console.log(`adopted: ${names.join(', ')}`);
  }
}
