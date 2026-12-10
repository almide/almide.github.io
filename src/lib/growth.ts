import growth from '../evidence/growth.json';

const last = growth.days - 1;
const top = growth.lines[growth.lines.length - 1][1];
export const at = (day: number) => {
  const i = Math.max(1, growth.lines.findIndex(([d]) => d >= day));
  const [[d0, n0], [d1, n1]] = [growth.lines[i - 1], growth.lines[i]];
  const lines = n0 + ((n1 - n0) * (day - d0)) / (d1 - d0);
  return { x: (day / last) * 100, y: (lines / top) * 100 };
};
export const area = `M0 100 ${growth.lines.map(([d]) => { const p = at(d); return `L${p.x.toFixed(2)} ${(100 - p.y).toFixed(2)}`; }).join(' ')} L100 100Z`;
export const night = growth.hours.slice(0, 6).reduce((a, b) => a + b, 0);
export { growth };
