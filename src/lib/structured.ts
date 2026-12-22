import { url } from '../content/shared';
import { type Lang, htmlLang } from './lang';

const site = 'https://almide.github.io/';
const id = `${site}#almide`;
const plain = (html: string) => html.replace(/<\/(p|li|td|th|tr|pre)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const language = (description: string) => ({
  '@type': 'SoftwareSourceCode', '@id': id, name: 'Almide', description, url: site,
  codeRepository: url.repo, license: ['https://spdx.org/licenses/MIT', 'https://spdx.org/licenses/Apache-2.0'],
  keywords: 'programming language, LLM, AI coding agents, WebAssembly, static typing, compiler', sameAs: [url.repo],
});
export const homeData = (lang: Lang, description: string) => graph({ '@type': 'WebSite', '@id': `${site}#site`, name: 'Almide', url: site, inLanguage: htmlLang[lang] }, language(description));
export const aboutData = (lang: Lang, description: string, items: { q: string; a: string }[]) => graph(language(description), {
  '@type': 'FAQPage', inLanguage: htmlLang[lang], about: { '@id': id },
  mainEntity: items.map(i => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: plain(i.a) } })),
});
export const articleData = (lang: Lang, headline: string, description: string, page: string) => ({
  '@context': 'https://schema.org', '@type': 'TechArticle', headline, description, inLanguage: htmlLang[lang],
  url: new URL(page, site).href, author: { '@type': 'Person', name: 'O6lvl4', url: 'https://github.com/O6lvl4' },
  about: { '@type': 'SoftwareSourceCode', '@id': id, name: 'Almide', url: site },
});
