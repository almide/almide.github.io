import { pathFor, type Lang } from './lang';
import en from '../../advent/2026/index.html?raw';
import ja from '../../ja/advent/2026/index.html?raw';
import zh from '../../zh/advent/2026/index.html?raw';

const pages: Record<Lang, string> = { en, ja, zh };
const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
export const adventPath = (lang: Lang) => pathFor(lang, 'advent/2026/');

export function adventDays(lang: Lang) {
  const days = [...pages[lang].matchAll(/<li class="day[^"]*">([\s\S]*?)<\/li>/g)].map(([, cell], i) => {
    const link = cell.match(/<a class="t" href="([^"]+)">([\s\S]*?)<\/a>/);
    if (Number(cell.match(/class="d">(\d+)</)?.[1]) !== i + 1) throw new Error(`advent calendar (${lang}): day ${i + 1} is out of order`);
    return { day: i + 1, title: link ? plain(link[2]) : '', href: link ? new URL(link[1], `https://almide.github.io${adventPath(lang)}`).href.replace('https://almide.github.io/', '/') : '' };
  });
  if (days.length !== 25 || !days[0].href) throw new Error(`advent calendar (${lang}): read ${days.length} days`);
  return days;
}
