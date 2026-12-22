import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { readFile, readdir, mkdir } from 'node:fs/promises';

const site = path.resolve(new URL('../', import.meta.url).pathname);
const root = path.join(site, 'dist');
const out = path.join(site, 'test-results');
const routes = ['/', '/ja/', '/zh/', '/about/', '/ja/about/', '/zh/about/', '/story/', '/ja/story/', '/zh/story/', '/advent/2026/', '/ja/advent/2026/', '/zh/advent/2026/', '/advent/2026/day03/', '/zh/advent/2026/day06/'];
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const shared = [];
for (const file of (await readdir(root, { recursive: true })).filter(f => f.endsWith('index.html') && !f.startsWith('workshop'))) {
  const image = /property="og:image" content="([^"]+)"/.exec(await readFile(path.join(root, file), 'utf8'))?.[1];
  if (!image) continue;
  const png = await readFile(path.join(root, new URL(image).pathname));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], `${file}: share card has the wrong size`);
  shared.push(file);
}
for (const route of ['index.html', 'ja/index.html', 'story/index.html', 'advent/2026/index.html', 'advent/2026/day03/index.html']) assert.ok(shared.includes(route), `${route} has no share card`);
const server = http.createServer(async (req, res) => {
  try {
    let file = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (file.endsWith('/')) file += 'index.html';
    file = path.resolve(root, `.${file}`);
    if (!file.startsWith(`${root}${path.sep}`)) { res.writeHead(403).end(); return; }
    const content = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' }).end(content);
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
await mkdir(out, { recursive: true });
try {
  let renders = 0;
  for (const width of [320, 360, 390, 600, 768, 1024, 1440]) for (const scheme of ['light', 'dark']) for (const route of routes) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    const errors = []; const failed = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`); });
    assert.equal((await page.goto(base + route)).status(), 200);
    await page.evaluate(() => document.fonts.ready);
    const seen = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      bg: getComputedStyle(document.body).backgroundColor,
      header: [...document.querySelectorAll('header:not(article header) a, header:not(article header) button:not([hidden])')].map(el => ({ text: el.textContent.trim(), ...el.getBoundingClientRect().toJSON() })).filter(box => box.width > 0),
    }));
    assert.ok(seen.scroll <= width + 1, `${route} overflows at ${width}: ${seen.scroll}`);
    assert.equal(seen.bg, scheme === 'light' ? 'rgb(244, 246, 244)' : 'rgb(7, 12, 12)', `${route} ${scheme} ground`);
    assert.ok(seen.header.length >= 5);
    for (const box of seen.header) {
      assert.ok(box.left >= -1 && box.right <= width + 1, `${route} ${width}: header item outside the screen: ${box.text}`);
      assert.ok(box.height >= 43, `${route} ${width}: header item too small to touch: ${box.text}`);
    }
    if ([390, 1440].includes(width)) await page.screenshot({ path: path.join(out, `${route.replaceAll('/', '-')}${width}-${scheme}.png`), fullPage: !route.includes('story') });
    assert.deepEqual(errors, [], `${route}: script errors`);
    assert.deepEqual(failed, [], `${route}: missing files`);
    await page.close();
    renders += 1;
  }

  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto(`${base}/`);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '#main');
  const theme = page.locator('[data-theme-toggle]');
  await theme.click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.goto(`${base}/ja/`);
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.goto(`${base}/ja/advent/2026/`);
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.goto(`${base}/#limits`);
  await page.locator('.locale a[lang="ja"]').click();
  await page.waitForURL('**/ja/#limits');

  for (const route of ['/advent/2026/', '/ja/advent/2026/', '/zh/advent/2026/']) {
    await page.goto(base + route);
    const wrong = await page.evaluate(() => {
      const heads = [...document.querySelectorAll('.week span')].map(el => Math.round(el.getBoundingClientRect().left));
      const days = [...document.querySelectorAll('.calendar li[data-date]')];
      if (heads.length !== 7 || days.length !== 25) return [`${heads.length} weekdays, ${days.length} days`];
      return days.filter((el, i) => Math.round(el.getBoundingClientRect().left) !== heads[new Date(Date.UTC(2026, 11, i + 1)).getUTCDay()]).map(el => el.dataset.date);
    });
    assert.deepEqual(wrong, [], `${route}: days under the wrong weekday`);
  }

  const noScript = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  const plain = await noScript.newPage();
  for (const route of routes) { await plain.goto(base + route); assert.ok(await plain.locator('h1').isVisible()); }
  await plain.goto(`${base}/`);
  const certified = plain.locator('.outcome .certified');
  assert.ok(await certified.isVisible() && await plain.locator('.refused:visible').count() === 0);
  const kinds = await plain.$$eval('[data-check]', rows => rows.map(row => row.dataset.check));
  assert.equal(kinds.length, 7);
  for (const kind of kinds) {
    await plain.locator(`[data-check="${kind}"] label`).click();
    const stopped = await plain.$$eval('[data-check]', rows => rows.filter(row => row.querySelector('label > .stop').checkVisibility()).map(row => row.dataset.check));
    assert.deepEqual(stopped, [kind], 'only the check that was broken refuses');
    assert.equal(await plain.locator('[data-check] label > .pass:visible').count(), kind === 'file' ? 0 : 6);
    assert.ok(!await certified.isVisible() && await plain.locator(`[data-for="${kind}"]`).isVisible(), 'the refusal says which check');
  }
  await plain.locator('[data-for="file"] .reset').click();
  assert.ok(await certified.isVisible(), 'the demo goes back without scripts');

  await page.goto(`${base}/`);
  const row = page.locator('[data-check="bounds"]');
  await row.locator('label').click();
  assert.ok(await page.locator('[data-for="bounds"]').isVisible() && await row.locator('label > .stop').isVisible(), 'a switch stays on after a click');
  await row.locator('label').click();
  assert.ok(await page.locator('.outcome .certified').isVisible(), 'the same switch turns it back off');

  await page.goto(`${base}/story/`);
  if (await page.locator('[data-track]').count()) {
    const at = () => page.evaluate(() => { const track = document.querySelector('[data-track]'); return [...track.querySelectorAll('.slide')][Math.round(track.scrollLeft / track.clientWidth)].id; });
    const ids = await page.$$eval('[data-track] .slide', slides => slides.map(slide => slide.id));
    const arrives = id => page.waitForFunction(id => location.hash === `#${id}` && [...document.querySelectorAll('[data-deck] nav a')].filter(a => a.getAttribute('aria-current') === 'true').map(a => a.hash).join() === `#${id === 'hope' ? 'dec' : id}`, id);
    for (const id of ids.slice(1)) { await page.locator('[data-go="1"]').click(); await arrives(id); assert.equal(await at(), id); }
    assert.ok(await page.locator('[data-go="1"]').isDisabled());
    await page.setViewportSize({ width: 900, height: 800 });
    await page.waitForTimeout(200);
    assert.equal(await at(), ids.at(-1), 'a resize keeps the slide');
    await page.keyboard.press('ArrowLeft');
    await arrives(ids.at(-2));
    for (const id of ids) {
      await page.goto('about:blank');
      await page.goto(`${base}/story/${id === ids[0] ? '' : `#${id}`}`);
      await page.waitForTimeout(150);
      assert.equal(await at(), id, `link to ${id}`);
      assert.equal(await page.evaluate(() => scrollY), 0, `link to ${id} opens at the top`);
    }
    for (const [width, height] of [[1920, 950], [1440, 790], [1366, 650], [1280, 600], [1024, 700], [820, 1100], [768, 950], [430, 740], [390, 664], [375, 553], [360, 640]]) for (const prefix of ['', 'ja/', 'zh/']) {
      const screen = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
      await screen.goto(`${base}/${prefix}story/`);
      await screen.evaluate(() => document.fonts.ready);
      const cut = await screen.evaluate(() => {
        const found = [];
        const track = document.querySelector('[data-track]').getBoundingClientRect();
        if (track.bottom > innerHeight + 1) found.push(`the deck ends ${Math.round(track.bottom - innerHeight)}px below the screen`);
        for (const slide of document.querySelectorAll('[data-track] .slide')) {
          const box = slide.getBoundingClientRect();
          if (slide.scrollHeight > slide.clientHeight) found.push(`${slide.id} scrolls by ${slide.scrollHeight - slide.clientHeight}px`);
          for (const el of slide.querySelectorAll('h1, h2, h3, p, b, li, a, s, code, figure, figcaption, blockquote, dt, dd, .exhibit div')) {
            const at = el.getBoundingClientRect();
            if (!at.width || el.closest('pre')) continue;
            const holder = el.parentElement.closest('li, figure, .exhibit div')?.getBoundingClientRect() ?? box;
            if (at.bottom > holder.bottom + 1 || at.right > holder.right + 1 || at.top < holder.top - 1) found.push(`${slide.id}: ${el.tagName} "${el.textContent.trim().slice(0, 24)}" leaves its box`);
          }
          for (const p of slide.querySelectorAll('.exhibit p, .exhibit ul')) if (p.scrollHeight > p.clientHeight + 2 && getComputedStyle(p).display !== 'inline') found.push(`${slide.id}: text runs out of its panel`);
          for (const row of slide.querySelectorAll('.race li')) {
            const rail = row.querySelector('.rail').getBoundingClientRect(), value = row.querySelector('strong').getBoundingClientRect();
            if (rail.right > value.left && rail.left < value.right && rail.bottom > value.top + 1 && rail.top < value.bottom - 1) found.push(`${slide.id}: the bar covers "${row.querySelector('strong').textContent}"`);
          }
          for (const pre of slide.querySelectorAll('pre')) if (pre.scrollHeight > pre.clientHeight + 1 || pre.scrollWidth > pre.clientWidth + 1) found.push(`${slide.id}: code is cut`);
        }
        return found;
      });
      assert.deepEqual(cut, [], `/${prefix}story/ at ${width}x${height}`);
      await screen.close();
    }
  }
  console.log(`PASS: ${renders} renders; theme, language, skip link, no-script broken evidence and story deck checks.`);
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
