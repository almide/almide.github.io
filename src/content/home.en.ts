import type { Home } from './home';
import { count, facts, url } from './shared';

const home: Home = {
  title: 'Almide — a statically typed language for AI-written code, compiled to WebAssembly and native',
  description: 'Almide is a statically typed programming language for code that AI agents write and edit. One source compiles directly to WebAssembly and, through Rust, to native binaries. When the model is wrong, the compiler names the fix.',
  nav: 'Main navigation', language: 'Language', skip: 'Skip to content', theme: { light: 'Use light theme', dark: 'Use dark theme' },
  links: [{ href: '/story/', label: 'Story' }, { href: url.docs, label: 'Docs' }, { href: url.play, label: 'Playground' }],
  hero: {
    title: 'A language to bring peace of mind to a time when AI writes the code.',
    lead: 'Safety is checked by the compiler. So you can rely on code you didn’t write yourself.',
    actions: [{ href: url.play, label: 'Try it in your browser' }, { href: url.repo, label: 'Source on GitHub' }],
  },
  bench: {
    checks: [
      { id: 'ownership', name: 'Ownership', asks: 'Is every value freed once, and never used after?', why: 'One record was removed: the one where the function large gives its memory back. That is a leak, so the ownership check stops it.' },
      { id: 'bounds', name: 'Bounds', asks: 'Is every list index checked before the read?', why: 'The record of the range check before a list read was removed. The read is now unchecked, so the bounds check stops it.' },
      { id: 'init', name: 'Initialization', asks: 'Is every slot written before it can be read?', why: 'There are two slots, and the record of writing one of them was removed. It would be read empty, so the initialization check stops it.' },
      { id: 'fields', name: 'Fields', asks: 'Does every field access fit the record?', why: 'Order has three fields, and the evidence now reads a fourth. The field check stops it.' },
      { id: 'names', name: 'Names', asks: 'Is everything that is used defined?', why: 'The evidence now uses function 27, which does not exist. The name check stops it.' },
      { id: 'caps', name: 'Capabilities', asks: 'Does it reach only what it declares?', why: 'The function large now reads a file, which it never declared. The capability check stops it.' },
      { id: 'file', name: 'File', asks: 'Is the file the one the evidence was written for, to the last bit?', why: 'One bit of orders.wasm was flipped. It is no longer the file the evidence describes, so it is stopped before the six checks begin.' },
    ],
    pick: 'Break one thing with a switch and see which check stops it.',
    bytes: `${count(facts.ordersBytes)} bytes`,
    breaks: (name: string) => `Break: ${name}`,
    stopped: (name: string) => `Refused: ${name}`,
    reset: 'Put it back',
    accepted: `${facts.ordersWitnesses} pieces of evidence, all accepted.`,
    caption: `Output of almide ${facts.release.slice(1)} for this program, abridged. The ${facts.ordersWitnesses} pieces of evidence are grouped into six here. Each refusal is the output of a real check after changing one place in the evidence or the file.`,
  },
  repair: {
    title: 'A wrong line comes back with its repair',
    lead: 'When the repair is mechanical, almide fix applies it. When it is a guess about what you meant, it stays a suggestion.',
    wrote: 'What the model wrote', says: 'What the compiler says', fixed: 'After almide fix',
  },
  freed: {
    title: 'There is no garbage collector in there',
    lead: 'When memory is given back is settled at build time. With Perceus-style reference counting, the compiler writes the releases into the code itself. You write no ownership, no lifetimes and no free.',
    wrote: 'What you write', placed: 'The releases the compiler placed',
    stats: [{ value: '20 million', label: 'strings made and thrown away' }, { value: '0.4 MB', label: 'of memory from start to finish, never growing' }, { value: '0 lines', label: 'written for the sake of memory' }],
    caption: `Measured by running the WebAssembly from almide ${facts.release.slice(1)} on Node.js. count.wasm shows an excerpt of the emitted instructions, with numbers replaced by names. Native builds have no garbage collector either.`,
  },
  plates: {
    title: 'Nobody has to trust the compiler',
    lead: 'It writes down evidence of what it did. Four checkers, each built a different way, read that evidence.',
    items: [
      { name: 'Buildgate', what: 'A separate implementation in Rust.', stops: 'Stops a bad build before the file is written.', where: 'Runs on your machine' },
      { name: 'Byteanchor', what: 'Opens the finished file.', stops: 'Stops evidence about an instruction that isn’t there.', where: 'Runs in CI' },
      { name: 'Proofcast', what: 'The proven rule, as a program.', stops: 'Stops a proof that exists only on paper, by running it on every test program.', where: 'Runs in CI' },
      { name: 'Proofcore', what: 'The rule, proven in Rocq.', stops: 'Stops a mistake in the rule itself.', where: 'Runs in CI' },
    ],
  },
  same: {
    title: 'One source, the same bytes out',
    lead: `Native code goes through Rust. WebAssembly is emitted directly. CI runs ${count(facts.corpus)} programs on both and compares what they print and how they exit.`,
    native: 'Native', wasm: 'WebAssembly', same: 'The two outputs are equal',
  },
  stats: {
    items: [
      { value: count(facts.theorems), label: 'theorems and lemmas about the checkers, with no added axioms' },
      { value: count(facts.certifiedWasm), label: 'test programs whose WebAssembly build is fully certified' },
      { value: count(facts.contracts), label: 'promises about behaviour, each tied to a test that runs' },
      { value: `${facts.helloBytes} B`, label: 'hello world as a WebAssembly file' },
    ],
    source: `Counted at ${facts.release}, commit ${facts.commit} (${facts.date}). The promises were counted on ${facts.contractsDate}.`,
  },
  edges: {
    title: 'What doesn’t hold yet',
    nowLabel: 'Today', nextLabel: 'Aim',
    rows: [
      { topic: 'What the evidence covers', now: 'Ownership, list indexes, records and tuples, names and capabilities. Map slots and the runtime’s own routines carry none.', next: 'No memory access in a shipped file is left unexplained.' },
      { topic: 'Native builds', now: 'The evidence is judged in the project’s own verification, not at your build, and rustc is trusted.', next: 'One checked form behind both targets.' },
      { topic: 'Writing it', now: 'No comparison with other languages under the same conditions.', next: 'That table, with Almide first in it.' },
      { topic: 'What you meant', now: 'A program can pass every check and still compute the wrong thing.', next: 'This stays the job of your tests.' },
    ],
  },
  start: {
    title: 'See where it breaks',
    lead: 'Almide is pre-1.0 and has known bugs. If you hit one, an issue is the most useful thing you can send.',
    copy: 'Copy', copied: 'Copied',
    needs: 'For macOS and Linux. The installer uses the GitHub CLI to verify the release.',
    play: 'Open the playground',
  },
  footer: {
    note: 'The text on this page was drafted with an AI assistant and checked against the repository.',
    nav: 'More', links: [{ href: '/about/', label: 'What is Almide?' }, { href: url.design, label: 'Why Almide exists' }, { href: url.trust, label: 'Proven and trusted' }, { href: url.issues, label: 'Issues' }],
  },
};
export default home;
