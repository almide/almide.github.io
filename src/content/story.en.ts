import type { Story } from './story';
import { count, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274 days', description: 'From 10,000 lines to 780,000 in 274 days: what was thrown away, what shipped wrong, and what it turned into.',
  region: 'The story so far, as slides', tabs: 'Slides', prev: 'Previous slide', next: 'Next slide', count: 'of',
  cover: {
    tab: 'Start', when: 'December 5', title: '274 days, from 10,000 lines to 780,000.',
    lead: 'What got thrown away, what shipped wrong, and what it turned into. All of it is in the repository’s own history.',
    stats: [
      { value: count(growth.commits), label: `commits, on ${growth.activeDays} of those ${growth.days} days` },
      { value: count(growth.releases), label: 'releases, the first one two days in' },
      { value: '77×', label: 'growth in lines of Rust' },
    ],
  },
  cuts: {
    tab: 'Cut', when: 'March 28', title: 'Seven things removed in eleven days',
    lead: 'Two targets was never the plan. I kept adding and throwing away, and this is what was left standing.',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid and crypto', version: 'v0.8.0' }, { name: 'JavaScript output', version: 'v0.9.0' }, { name: 'do blocks', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: 'implicit conversion', version: 'v0.9.4' }, { name: 'TypeScript output', version: 'v0.9.5' }],
    left: 'Left standing', kept: ['Native', 'WebAssembly'],
  },
  core: {
    tab: 'Core', when: 'May 26', title: 'Speed, size, memory, proof. Four days.',
    lead: 'The first proof arrived on day 80. It is about the memory design, and everything checked today grew out of it.',
    days: [
      { date: 'May 23', what: 'Speed', value: '1:1', note: 'level with Rust’s WebAssembly' },
      { date: 'May 24', what: 'Size', value: '336 B', note: 'for hello world' },
      { date: 'May 25', what: 'Memory', value: '0', note: 'annotations to write, and no garbage collector' },
      { date: 'May 26', what: 'Proof', value: 'Lean 4', note: 'every allocation is freed' },
    ],
  },
  wrong: {
    tab: 'Wrong', when: 'July 16', title: 'Then the safe version gave wrong answers',
    lead: 'v0.29.0 made the verified compiler the default. It threw this write away, reported the build as verified, and said nothing.',
    code: 'The program', printed: 'v0.29.0 printed', expected: 'v0.30.0 printed', said: 'and called the build “v1-verified”', fixed: 'the next day',
  },
  green: {
    tab: 'Green', when: 'July 30', title: 'Sixteen green checks measured nothing',
    lead: 'Afterwards I went through the checks themselves. Sixteen of them only said “passed”. Some of them:',
    passed: 'PASSED',
    cases: [
      { name: 'output-parity', truth: 'Skipped itself on every run it ever had' },
      { name: 'frees-churn', truth: 'Was never called by anything' },
      { name: 'wasm cross-target', truth: 'Stopped halfway and reported a pass' },
      { name: 'exercises', truth: 'Looked in a folder that no longer existed' },
      { name: 'receipt.sh', truth: 'Wrote FAIL, then exited with success' },
      { name: 'measured-TCB', truth: 'Copied the answer it was checking' },
    ],
  },
  night: {
    tab: 'Night', when: 'November 7', title: 'It kept growing while I slept',
    lead: 'Agents were writing it. The code doubled in ten weeks, past the point where I can read it. That is the problem the whole design is now about.',
    value: count(night), label: 'commits between midnight and six in the morning', axis: 'Hour of the day, Japan time', chart: 'Commits by hour of the day',
  },
  now: {
    tab: 'Now', when: 'December 5', title: 'The last thing I cut was the first goal',
    lead: 'Give a strong model any language and it scores near full marks, so “easy to write” proved nothing. What matters is what happens when it gets something wrong.',
    before: 'A language that is easy for AI to write',
    after: 'A language that tells you when the AI is wrong, and what to fix',
    actions: [{ href: url.play, label: 'Try it in your browser' }, { href: '/advent/2026/', label: 'Advent Calendar' }],
  },
  advent: { title: 'The story goes on, one article a day', lead: 'Odd days show Almide running. Even days explain how the day before works. Through December 25.', open: 'Open the calendar', latest: 'Latest' },
  footer: `Counts are from the commit history at ${growth.commit}, and the two outputs are from running the released compilers. The text was drafted with an AI assistant and checked against that history.`,
};
export default story;
