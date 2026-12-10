import type { Lang } from '../lib/lang';
import en from './story.en';
import ja from './story.ja';
import zh from './story.zh';

type Link = { href: string; label: string };
type Slide = { tab: string; when: string; title: string; lead: string };
export type Story = {
  title: string; description: string; region: string; tabs: string; prev: string; next: string; count: string;
  cover: Slide & { stats: { value: string; label: string }[] };
  cuts: Slide & { items: { name: string; version: string }[]; left: string; kept: string[] };
  core: Slide & { days: { date: string; what: string; value: string; note: string }[] };
  wrong: Slide & { code: string; printed: string; expected: string; said: string; fixed: string };
  green: Slide & { passed: string; cases: { name: string; truth: string }[] };
  night: Slide & { value: string; label: string; axis: string; chart: string };
  now: Slide & { before: string; after: string; actions: Link[] };
  advent: { title: string; lead: string; open: string; latest: string };
  footer: string;
};
export const order = ['cover', 'cuts', 'core', 'wrong', 'green', 'night', 'now'] as const;
export const day: Record<(typeof order)[number], number> = { cover: 273, cuts: 21, core: 80, wrong: 131, green: 145, night: 245, now: 273 };
export const story: Record<Lang, Story> = { en, ja, zh };
