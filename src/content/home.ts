import type { Lang } from '../lib/lang';
import en from './home.en';
import ja from './home.ja';
import zh from './home.zh';

type Link = { href: string; label: string };
type Head = { title: string; lead?: string };
export type Home = {
  title: string; description: string;
  nav: string; language: string; skip: string; theme: { light: string; dark: string }; links: Link[];
  hero: { title: string; lead: string; actions: Link[] };
  bench: { checks: { name: string; asks: string }[]; bytes: string; flip: string; accepted: string; refused: string; caption: string };
  repair: Head & { wrote: string; says: string; fixed: string };
  freed: Head & { wrote: string; placed: string; stats: { value: string; label: string }[]; caption: string };
  plates: Head & { items: { name: string; what: string; stops: string; where: string }[] };
  same: Head & { native: string; wasm: string; same: string };
  stats: { items: { value: string; label: string }[]; source: string };
  edges: Head & { nowLabel: string; nextLabel: string; rows: { topic: string; now: string; next: string }[] };
  start: Head & { copy: string; copied: string; needs: string; play: string };
  footer: { note: string; links: Link[]; nav: string };
};
export { install, url } from './shared';
export const home: Record<Lang, Home> = { en, ja, zh };
