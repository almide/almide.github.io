import type { Lang } from '../lib/lang';
import en from './story.en';
import ja from './story.ja';
import zh from './story.zh';

type Link = { href: string; label: string };
type Slide = { tab: string; when: string; title: string; lead: string };
export type Story = {
  title: string; description: string; region: string; tabs: string; prev: string; next: string; count: string;
  mar: Slide & { from: string; line: string[]; pillars: { name: string; means: string }[] };
  apr: Slide & { asked: string; said: string; stats: { value: string; label: string }[]; link: Link };
  may: Slide & { days: { date: string; what: string; value: string; note: string }[] };
  jun: Slide & { ways: string[]; same: string };
  jul: Slide & { passed: string; total: string; checks: { name: string; asks: string }[] };
  aug: Slide & { rows: { what: string; seconds: number; value: string }[]; caption: string };
  sep: Slide & { labels: string[] };
  oct: Slide & { size: string; unit: string; note: string };
  nov: Slide & { label: string };
  dec: Slide & { labels: string[] };
  hope: Slide & { line: string[]; why: string; actions: Link[] };
  advent: { title: string; lead: string; open: string; latest: string };
  footer: string;
};
export const order = ['mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'hope'] as const;
export const months = order.filter(k => k !== 'hope');
export const day: Record<(typeof order)[number], number> = { mar: 0, apr: 45, may: 80, jun: 92, jul: 130, aug: 154, sep: 204, oct: 217, nov: 267, dec: 277, hope: 277 };
export const story: Record<Lang, Story> = { en, ja, zh };
