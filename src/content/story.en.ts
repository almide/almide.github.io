import type { Story } from './story';
import { count, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274 days', description: 'From 10,000 lines to 780,000 in 274 days: what was thrown away, what shipped wrong, and what it turned into.',
  region: 'The story so far, as slides', tabs: 'Slides', prev: 'Previous slide', next: 'Next slide', count: 'of',
  mar: {
    tab: 'Mar', when: 'March 28', title: 'Seven things thrown away in the first month',
    lead: 'The first commit was March 7, and by the third day there were 10,000 lines. I kept adding and throwing away, and these two targets were left standing.',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid and crypto', version: 'v0.8.0' }, { name: 'JavaScript output', version: 'v0.9.0' }, { name: 'do blocks', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: 'implicit conversion', version: 'v0.9.4' }, { name: 'TypeScript output', version: 'v0.9.5' }],
    left: 'Left standing', kept: ['Native', 'WebAssembly'],
  },
  apr: {
    tab: 'Apr', when: 'April 17', title: 'Errors began to name the line to add',
    lead: 'The same mistake, given to two versions released two days apart. When an AI does the fixing, a line to paste beats an explanation.',
    before: 'v0.14.5, April 15', after: 'v0.14.6, April 17',
  },
  may: {
    tab: 'May', when: 'May 26', title: 'Speed, size, memory, proof. Four days.',
    lead: 'The first proof arrived on day 80. It is about the memory design, and everything checked today grew out of it.',
    days: [
      { date: 'May 23', what: 'Speed', value: '1:1', note: 'level with Rust’s WebAssembly' },
      { date: 'May 24', what: 'Size', value: '336 B', note: 'for hello world' },
      { date: 'May 25', what: 'Memory', value: '0', note: 'annotations to write, and no garbage collector' },
      { date: 'May 26', what: 'Proof', value: 'Lean 4', note: 'every allocation is freed' },
    ],
  },
  jun: {
    tab: 'Jun', when: 'June 7', title: 'One program, two different answers',
    lead: 'Only b was changed, yet on WebAssembly a changed too. That month every promise that the two outputs agree got a number, and evidence to go with it.',
    native: 'Native', wasm: 'WebAssembly', differ: 'is not equal to', fixed: 'Printed by v0.23.12 of May 31. Since v0.25.0 of June 7, both print 1.',
  },
  jul: {
    tab: 'Jul', when: 'July 16', title: 'Then the safe version gave wrong answers',
    lead: 'v0.29.0 made the verified compiler the default. It threw this write away, reported the build as verified, and said nothing.',
    code: 'The program', printed: 'v0.29.0 printed', expected: 'v0.30.0 printed', said: 'and called the build “v1-verified”', fixed: 'the next day',
  },
  checks: {
    tab: 'Jul', when: 'July 30', title: 'Sixteen green checks measured nothing',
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
  aug: {
    tab: 'Aug', when: 'August 6', title: 'The “!” you could skip became required',
    lead: 'A “!” leaves the function on failure, and the compiler had been adding it silently. Not even the author could see where a function might end.',
    before: 'v0.53.6, August 5: adds it silently, then stops midway', after: 'v0.55.0, August 6: refuses, and asks you to write it',
  },
  sep: {
    tab: 'Sep', when: 'September 24', title: 'Right answers, and a steady leak',
    lead: 'Only the path that leaves early on failure forgot to clean up. The answers were correct, so nothing showed until the memory was measured.',
    rows: [
      { version: 'v0.61.1', when: 'September 1', what: 'Leaving early cleans up nothing', mb: 192, value: '192 MB' },
      { version: 'v0.62.0', when: 'September 8', what: 'Strings are cleaned up, the result’s wrapper is not', mb: 224, value: '224 MB' },
      { version: 'v0.63.0', when: 'September 24', what: 'Everything is cleaned up', mb: 0.4375, value: '0.4 MB' },
    ],
    caption: 'WebAssembly memory after the same function fails one million times',
  },
  oct: {
    tab: 'Oct', when: 'October 3', title: 'Three times, I threw away a part that worked',
    lead: 'Each rebuild of the part that writes WebAssembly ended with the previous one deleted. The third still worked when v0.66.0 removed it. One place to fix is enough.',
    items: [{ name: '1st', version: 'v0.9.0' }, { name: '2nd, 59,470 lines', version: 'v0.33.0' }, { name: '3rd, 28,033 lines', version: 'v0.66.0' }],
    left: 'Left standing', kept: ['The 4th'],
  },
  nov: {
    tab: 'Nov', when: 'November 7', title: 'It kept growing while I slept',
    lead: 'Agents were writing it. The code doubled in ten weeks, past the point where I can read it. That is the problem the whole design is now about.',
    value: count(night), label: 'commits between midnight and six in the morning', axis: 'Hour of the day, Japan time', chart: 'Commits by hour of the day',
  },
  dec: {
    tab: 'Dec', when: 'December 5', title: 'The last thing I cut was the first goal',
    lead: 'Give a strong model any language and it scores near full marks, so “easy to write” proved nothing. What matters is what happens when it gets something wrong.',
    before: 'A language that is easy for AI to write',
    after: 'A language that tells you when the AI is wrong, and what to fix',
    actions: [{ href: url.play, label: 'Try it in your browser' }, { href: '/advent/2026/', label: 'Advent Calendar' }],
  },
  advent: { title: 'The story goes on, one article a day', lead: 'Odd days show Almide running. Even days explain how the day before works. Through December 25.', open: 'Open the calendar', latest: 'Latest' },
  footer: `Counts are from the commit history at ${growth.commit}, and the two outputs are from running the released compilers. The text was drafted with an AI assistant and checked against that history.`,
};
export default story;
