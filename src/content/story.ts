import type { Lang } from '../lib/lang';
import en from './story.en';
import ja from './story.ja';
import zh from './story.zh';

type Link = { href: string; label: string };
type Slide = { tab: string; when: string; title: string; lead: string };
export type Story = {
  title: string; description: string; region: string; tabs: string; prev: string; next: string; count: string;
  mar: Slide & { items: { name: string; version: string }[]; left: string; kept: string[] };
  apr: Slide & { before: string; after: string };
  may: Slide & { days: { date: string; what: string; value: string; note: string }[] };
  jun: Slide & { native: string; wasm: string; differ: string; fixed: string };
  jul: Slide & { code: string; printed: string; expected: string; said: string; fixed: string };
  checks: Slide & { passed: string; cases: { name: string; truth: string }[] };
  aug: Slide & { before: string; after: string };
  sep: Slide & { rows: { version: string; when: string; what: string; mb: number; value: string }[]; caption: string };
  oct: Slide & { items: { name: string; version: string }[]; left: string; kept: string[] };
  nov: Slide & { value: string; label: string; axis: string; chart: string };
  dec: Slide & { before: string; after: string; actions: Link[] };
  advent: { title: string; lead: string; open: string; latest: string };
  footer: string;
};
export const order = ['mar', 'apr', 'may', 'jun', 'jul', 'checks', 'aug', 'sep', 'oct', 'nov', 'dec'] as const;
export const months = order.filter(k => k !== 'checks');
export const day: Record<(typeof order)[number], number> = { mar: 21, apr: 41, may: 80, jun: 92, jul: 131, checks: 145, aug: 152, sep: 201, oct: 210, nov: 245, dec: 273 };
export const story: Record<Lang, Story> = { en, ja, zh };
