import { cp, rm, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(site, 'dist');
const kept = ['advent', 'ja', 'zh', 'fonts', 'style.css', 'site.js', 'favicon.svg', 'robots.txt', 'llms.txt', 'stars.json', 'sitemap.xml', '.nojekyll', 'googlec725350222bbc818.html', '2b8c197bfd37cc3b7cdf15b17ff8e3dc.txt'];
const exists = file => stat(file).then(() => true, () => false);

async function files(dir) {
  const entries = await readdir(path.join(site, dir), { withFileTypes: true });
  return (await Promise.all(entries.map(e => e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]))).flat();
}

const workshop = process.argv.includes('--with-workshop');
if (!workshop) await rm(path.join(dist, 'workshop'), { recursive: true, force: true });
let copied = 0;
for (const name of kept) {
  if (!await exists(path.join(site, name))) continue;
  const list = (await stat(path.join(site, name))).isDirectory() ? await files(name) : [name];
  for (const file of list) {
    if (/(^|\/)advent\/2026\/(day\d\d\/)?index\.html$/.test(file)) {
      if (!await exists(path.join(dist, file))) throw new Error(`${file} has no page built from it`);
      continue;
    }
    if (await exists(path.join(dist, file))) throw new Error(`${file} is both built from src/ and kept as a static file`);
    await cp(path.join(site, file), path.join(dist, file));
    copied += 1;
  }
}
console.log(`dist/: ${copied} static files added, workshop ${workshop ? 'kept for preview' : 'left out'}`);
