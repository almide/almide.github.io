export const langs = ['en', 'ja', 'zh'] as const;
export type Lang = (typeof langs)[number];
export const htmlLang: Record<Lang, string> = { en: 'en', ja: 'ja', zh: 'zh-Hans' };
export const langName: Record<Lang, string> = { en: 'EN', ja: '日本語', zh: '中文' };
export const prefix: Record<Lang, string> = { en: '', ja: 'ja/', zh: 'zh/' };
export const pathFor = (lang: Lang, page = '') => `/${prefix[lang]}${page}`;
export const langPaths = () => langs.map(lang => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));
