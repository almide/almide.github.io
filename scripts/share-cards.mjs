import { chromium } from 'playwright';
import http from 'node:http';
import path from 'node:path';
import { copyFile, mkdir, readFile, readdir } from 'node:fs/promises';

const root = path.resolve(new URL('../dist', import.meta.url).pathname);
const pages = (await readdir(root, { recursive: true })).filter(f => /(^|\/)index\.html$/.test(f) && !f.startsWith('workshop'));
const server = http.createServer(async (req, res) => {
  try { res.end(await readFile(path.join(root, path.normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))))); } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
const page = await context.newPage();
// The name is the drawn wordmark, never type: the brand guideline rules out
// setting it in another typeface. Beside the symbol it keeps the proportions of
// the horizontal logo (42 px of wordmark to a 93.8 px symbol, 14.4 px apart).
const wordmark = await readFile(new URL('./wordmark.svg', import.meta.url), 'utf8');
const text = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
let drawn = 0;
try {
  for (const file of pages) {
    await page.goto(`http://127.0.0.1:${server.address().port}/${file}`);
    const seen = await page.evaluate(() => ({
      image: document.querySelector('meta[property="og:image"]')?.content,
      title: document.querySelector('meta[property="og:title"]')?.content,
      lang: document.documentElement.lang,
      logo: document.querySelector('header .brand svg')?.outerHTML,
    }));
    if (!seen.image) continue;
    const day = /advent\/2026\/day(\d\d)\//.exec(file)?.[1];
    const rest = seen.title.replace(/^Almide — /, '');
    const title = rest.length < 18 ? seen.title.replace(' — ', seen.lang === 'en' ? ': ' : ' ') : day ? rest : rest[0].toUpperCase() + rest.slice(1);
    await page.evaluate(({ html }) => { document.body.innerHTML = html; }, { html: `
      <style>
        html, body { container-type: normal; width: 1200px; height: 630px; overflow: hidden; }
        .share { --logo-body: var(--flood-ink); position: relative; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; width: 1200px; height: 630px; padding: 64px 72px; background: var(--flood); color: var(--flood-ink); }
        .share .top, .share .foot { display: flex; align-items: center; justify-content: space-between; font-size: 30px; color: var(--flood-muted); }
        .share .name { display: flex; align-items: center; gap: 14.4px; color: var(--flood-ink); font-size: 44px; font-weight: 600; letter-spacing: -.03em; }
        .share svg { width: 93.8px; height: 93.8px; }
        .share .name svg:last-child { width: auto; height: 42px; }
        .share .name { margin-block: -26px; }
        .share .name:has(svg:only-child) { margin-block: 0; }
        .share h1 { margin: 0; max-width: 1056px; font-size: 84px; font-weight: 600; line-height: 1.16; letter-spacing: -.035em; text-wrap: balance; word-break: auto-phrase; overflow-wrap: anywhere; }
        .share .mark { position: absolute; right: 40px; top: 105px; }
        .share .mark svg { width: 420px; height: 420px; }
        .share:has(.mark) h1 { max-width: 660px; font-size: 72px; }
        .share .day { color: var(--flood-ink); font-size: 44px; font-weight: 600; font-variant-numeric: tabular-nums; }
      </style>
      <div class="share">${day ? '' : `<div class="mark">${seen.logo}</div>`}<div class="top"><span class="name">${day ? seen.logo : ''}${wordmark}</span>${day ? `<span class="day">12 / ${day}</span>` : ''}</div>
      <h1>${text(title)}</h1><div class="foot"><span>${day ? 'Almide Advent Calendar 2026' : 'almide.github.io'}</span></div></div>` });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const h = document.querySelector('.share h1');
      for (let size = parseFloat(getComputedStyle(h).fontSize); size > 40 && h.getBoundingClientRect().height > 340; size -= 2) h.style.fontSize = `${size}px`;
    });
    const out = path.join(root, new URL(seen.image).pathname);
    await mkdir(path.dirname(out), { recursive: true });
    await page.screenshot({ path: out });
    // The address the pages named before the wordmark, for whoever still asks for it.
    await copyFile(out, path.join(path.dirname(out), 'card.png'));
    drawn += 1;
  }
} finally { await browser.close(); server.close(); }
console.log(`share cards: ${drawn} drawn`);
