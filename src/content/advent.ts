import type { Lang } from '../lib/lang';

export const advent: Record<Lang, { latest: string; all: string; contents: string; previous: string; next: string }> = {
  en: { latest: 'Latest', all: 'All 25 days', contents: 'In this article', previous: 'Previous day', next: 'Next day' },
  ja: { latest: '新しい記事', all: '25日ぶんの一覧', contents: '目次', previous: '前の日', next: '次の日' },
  zh: { latest: '最新文章', all: '全部 25 天', contents: '目录', previous: '上一天', next: '下一天' },
};
