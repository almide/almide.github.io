import facts from '../evidence/facts.json';
export { facts };
export const count = (n: number) => n.toLocaleString('en-US');
export const install = `curl --proto '=https' --tlsv1.2 -fsSL \\
  https://raw.githubusercontent.com/almide/almide/main/tools/install.sh | sh`;
export const url = {
  docs: 'https://almide.github.io/docs/',
  play: 'https://almide.github.io/playground/',
  repo: 'https://github.com/almide/almide',
  issues: 'https://github.com/almide/almide/issues',
  trust: 'https://github.com/almide/almide/blob/develop/docs/contracts/proven-vs-trusted.md',
  design: 'https://github.com/almide/almide/blob/develop/docs/design/DESIGN.md',
};
export const release = (v: string) => `https://github.com/almide/almide/releases/tag/${v}`;
