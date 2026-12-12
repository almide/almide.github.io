import type { Story } from './story';
import { url } from './shared';
import { growth } from '../lib/growth';

const story: Story = {
  title: 'Almide — the story so far', description: 'March to December 2026: what became possible, month by month.',
  region: 'The story so far, as slides', tabs: 'Slides', prev: 'Previous slide', next: 'Next slide', count: 'of',
  mar: {
    tab: 'Mar', when: 'March 7', title: 'It began as a language AI would not get lost in',
    lead: 'AI models mix up how each language says things: null, nil, None. So the first rule, on the first day, was one way to write each thing.',
    from: 'README, March 7, 19:08. The name was still Selmite', line: ['Not a language for humans to write freely.', 'A language for AI to converge correctly.'],
    pillars: [{ name: 'Predictable', means: 'few valid things can come next' }, { name: 'Local', means: 'what you need is nearby' }, { name: 'Repairable', means: 'an error points to one fix' }, { name: 'Compact', means: 'strict without being long' }],
  },
  apr: {
    tab: 'Apr', when: 'April 21', title: 'A language model ran in the browser',
    lead: 'Day 46. The inference code is written in Almide, compiled to WebAssembly, and it ran a model with 1.7 billion parameters. Whisper speech recognition ran that month too.',
    asked: 'The capital of Japan is', said: 'Tokyo',
    stats: [{ value: '1.7 B', label: 'parameters in the model' }, { value: '32 KB', label: 'size of the program' }, { value: 'CPU only', label: 'no GPU involved' }],
    link: { href: 'https://almide.github.io/bonsai-almide/', label: 'Open the demo (the model is 248 MB)' },
  },
  may: {
    tab: 'May', when: 'May 26', title: 'Speed, size, memory, proof. Four days.',
    lead: 'No garbage collector: I chose Perceus, where the compiler decides each place memory is freed. The first proof, on day 80, is about that design.',
    days: [
      { date: 'May 23', what: 'Speed', value: '1:1', note: 'level with Rust’s WebAssembly' },
      { date: 'May 24', what: 'Size', value: '336 B', note: 'for hello world' },
      { date: 'May 25', what: 'Perceus', value: '0', note: 'annotations, no GC' },
      { date: 'May 26', what: 'Proof', value: 'Lean 4', note: 'every allocation is freed' },
    ],
  },
  jun: {
    tab: 'Jun', when: 'June 7', title: 'The same answer, wherever it runs',
    lead: 'One source builds both native and WebAssembly. v0.25.0 numbered the 58 promises that the two agree, and tied each one to evidence that runs.',
    ways: ['Native', 'WebAssembly', 'WebAssembly on Node.js'], same: 'All three print the same',
  },
  jul: {
    tab: 'Jul', when: 'July 15', title: 'Every build comes with a certificate',
    lead: 'Since v0.29.0, each WebAssembly build has its certificates checked. That the checker counts correctly is backed by a proof a machine has verified.',
    passed: 'PASSED', total: 'CERTIFIED — 44 of 44 accepted',
    checks: [{ name: 'Ownership', asks: 'Every value is freed once and never used after' }, { name: 'Bounds', asks: 'Every list index is checked before the read' }, { name: 'Initialization', asks: 'Every slot is written before it is read' }, { name: 'Fields', asks: 'Every field access fits the record' }, { name: 'Names', asks: 'Everything that is used is defined' }, { name: 'Capabilities', asks: 'It reaches only what it declares' }],
  },
  aug: {
    tab: 'Aug', when: 'August 8', title: '50 million lines in 0.95 seconds',
    lead: 'Read 632 MB of text and report the lowest, mean and highest value per place. It runs in parallel with no threads or locks in the code, in 2 MB of memory.',
    rows: [{ what: 'Read and add up line by line', seconds: 15.2, value: '15.2 s' }, { what: 'Split and update in one pass', seconds: 8.2, value: '8.2 s' }, { what: 'Divide the file, 8 at a time', seconds: 1.27, value: '1.27 s' }, { what: '12 at a time', seconds: 0.95, value: '0.95 s' }],
    caption: 'Recorded on August 8 with a development build. M4 Pro Mac, native',
  },
  sep: {
    tab: 'Sep', when: 'September 27', title: 'An HTTP server, and this is all of it',
    lead: 'v0.64.0 brought a router. A handler is an ordinary function, so it can be tested without starting a server.',
    labels: ['Call it from a browser or curl', 'An unknown URL is a 404, with nothing to write'],
  },
  oct: {
    tab: 'Oct', when: 'October 10', title: 'Hello World, all of it',
    lead: 'This is the whole WebAssembly file that v0.67.0 writes, with nothing left out. The green part is “Hello, World!”.',
    size: '325', unit: 'bytes', note: 'The printing and the memory handling are both in there. It runs as it is wherever WASI is available.',
  },
  nov: {
    tab: 'Nov', when: 'November 29', title: 'The standard library, checked one by one',
    lead: 'For v0.70.0, each function was examined: the same answer on native and WebAssembly, no wasted copies, no memory left behind.',
    label: 'functions inspected on both outputs',
  },
  dec: {
    tab: 'Dec', when: 'December 9', title: 'Decide what the code may touch',
    lead: 'Write down which folder AI-written code may read. If a line reaches outside it, v0.71.0 refuses before anything runs.',
    labels: ['What it was granted: read ./data, nothing else', 'What the build says'],
  },
  hope: {
    tab: 'Dec', when: 'Now', title: 'When you can no longer read it all, what do you trust?',
    lead: 'I started this language over a weekend in March, and I am still making it. The code has outgrown what I can read. So I keep adding ways to check it without reading.',
    line: ['To build a way', 'to trust software', 'that AI wrote.'],
    why: 'AI already writes software. The means of trusting it are only partly here: some of it is proven, the rest only tested. Making what is missing is, I think, the work of this language.',
    actions: [{ href: url.play, label: 'Try it in your browser' }, { href: '/advent/2026/', label: 'Advent Calendar' }],
  },
  advent: { title: 'The story goes on, one article a day', lead: 'Odd days show Almide running. Even days explain how the day before works. Through December 25.', open: 'Open the calendar', latest: 'Latest' },
  footer: `The graph is lines of Rust, from the history up to commit ${growth.commit}. The outputs come from running the released compilers: v0.64.0 for September, v0.71.1 for the rest. The April and August figures were recorded on the day. The text was drafted with an AI assistant and checked against that history.`,
};
export default story;
