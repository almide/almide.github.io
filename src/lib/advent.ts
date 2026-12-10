import { pathFor, type Lang } from './lang';
import en from '../../advent/2026/index.html?raw';
import ja from '../../ja/advent/2026/index.html?raw';
import zh from '../../zh/advent/2026/index.html?raw';

const calendars: Record<Lang, string> = { en, ja, zh };
const articles = import.meta.glob(['../../advent/2026/day*/index.html', '../../zh/advent/2026/day*/index.html'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const site = 'https://almide.github.io';

const named: Record<string, string> = { lt: '<', gt: '>', quot: '"', amp: '&', apos: "'", nbsp: ' ' };
const entity = (whole: string, code: string) => {
  const number = code.match(/^#(?:x([0-9a-f]+)|(\d+))$/i);
  const text = number ? String.fromCodePoint(number[1] ? parseInt(number[1], 16) : Number(number[2])) : named[code];
  if (text === undefined) throw new Error(`advent: unknown entity ${whole}`);
  return text;
};
export const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, entity).replace(/\s+/g, ' ').trim();
export const adventPath = (lang: Lang) => pathFor(lang, 'advent/2026/');
const local = (href: string, base: string) => new URL(href, site + base).href.replace(`${site}/`, '/');

function take(source: string, pattern: RegExp, what: string) {
  const found = source.match(pattern);
  if (!found) throw new Error(`advent: cannot read the ${what}`);
  return found[1];
}

export function adventDays(lang: Lang) {
  const days = [...calendars[lang].matchAll(/<li class="day[^"]*">([\s\S]*?)<\/li>/g)].map(([, cell], i) => {
    if (Number(cell.match(/class="d">(\d+)</)?.[1]) !== i + 1) throw new Error(`advent calendar (${lang}): day ${i + 1} is out of order`);
    const link = cell.match(/<a class="t" href="([^"]+)"/);
    return {
      day: i + 1,
      date: plain(take(cell, /class="dt">([\s\S]*?)<\/span>/, `date of day ${i + 1}`)).replace(/\s*·$/, ''),
      kind: plain(take(cell, /class="k"><span class="dt">[\s\S]*?<\/span>([\s\S]*?)<\/span>/, `kind of day ${i + 1}`)),
      title: plain(take(cell, /class="t"[^>]*>([\s\S]*?)<\/(?:a|span)>/, `title of day ${i + 1}`)),
      href: link ? local(link[1], adventPath(lang)) : '',
    };
  });
  if (days.length !== 25 || !days[0].href) throw new Error(`advent calendar (${lang}): read ${days.length} days`);
  return days;
}

export function adventCalendar(lang: Lang) {
  const source = calendars[lang];
  return {
    page: plain(take(source, /<title>([\s\S]*?)<\/title>/, 'page title')),
    description: plain(take(source, /<meta name="description" content="([^"]*)"/, 'description')),
    title: plain(take(source, /<h1>([\s\S]*?)<\/h1>/, 'title')),
    lead: plain(take(source, /<p class="sub">([\s\S]*?)<\/p>/, 'lead')),
    weekdays: [...take(source, /<div class="cal-head"[^>]*>([\s\S]*?)<\/div>/, 'weekdays').matchAll(/<span>(.*?)<\/span>/g)].map(m => m[1]),
    pads: new Date(Date.UTC(2026, 11, 1)).getUTCDay(),
    footer: plain(take(source, /<footer>[\s\S]*?<p>([\s\S]*?)<\/p>/, 'footer')),
    days: adventDays(lang),
  };
}

export const articlePaths = () => Object.keys(articles).map(file => {
  const [, zhDir, day] = file.match(/\.\.\/\.\.\/(zh\/)?advent\/2026\/day(\d\d)\/index\.html$/)!;
  return { params: { lang: zhDir ? 'zh' : undefined, day: `day${day}` }, props: { lang: (zhDir ? 'zh' : 'en') as Lang, day: Number(day) } };
});

export function adventArticle(lang: Lang, day: number) {
  const name = `day${String(day).padStart(2, '0')}`;
  const source = articles[`../../${lang === 'en' ? '' : `${lang}/`}advent/2026/${name}/index.html`];
  const what = `${lang} ${name}`;
  const body = take(source, /<div class="wrap post">\n?([\s\S]*?)<p class="postnav">/, `body of ${what}`);
  return {
    page: plain(take(source, /<title>([\s\S]*?)<\/title>/, `page title of ${what}`)),
    description: plain(take(source, /<meta name="description" content="([^"]*)"/, `description of ${what}`)),
    title: plain(take(source, /<h1>([\s\S]*?)<\/h1>/, `title of ${what}`)),
    when: plain(take(source, /<p class="eyebrow">[\s\S]*?<span>([\s\S]*?)<\/span>/, `date of ${what}`)),
    original: take(source, /hreflang="ja" href="([^"]+)"/, `Japanese original of ${what}`),
    footer: take(source, /<footer>[\s\S]*?<p>([\s\S]*?)<\/p>/, `footer of ${what}`),
    body,
    sections: [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map(m => ({ id: m[1], title: plain(m[2]) })),
  };
}
