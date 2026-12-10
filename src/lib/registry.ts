import adopted from '../components/adopted.json';

export const levels = ['atoms', 'molecules', 'organisms'] as const;
export type Level = (typeof levels)[number];
const files = import.meta.glob('../components/*/*.specimen.astro', { eager: true }) as Record<string, { default: any }>;

export const specimens = Object.entries(files).map(([file, module]) => {
  const [, level, name] = file.match(/components\/(\w+)\/(\w+)\.specimen\.astro$/)!;
  return { level: level as Level, name, Specimen: module.default, adopted: name in adopted };
}).sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level) || a.name.localeCompare(b.name));
