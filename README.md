# almide.github.io

The landing page for [Almide](https://github.com/almide/almide), served at <https://almide.github.io/>.

Built with Astro from the components in `src/`, and published by the `Verify and publish website` workflow after its checks pass on `main`. Every page and language link works without JavaScript.

| Path | What |
|---|---|
| `src/pages/[...lang]/` | The pages built from components, each in English, Japanese and Simplified Chinese |
| `src/pages/workshop/` | The component catalog and pages still being worked on. Never published |
| `advent/2026/`, `ja/advent/2026/`, `zh/advent/2026/` | The text of Advent Calendar 2026: the calendar in all three languages, and each day's article in English and Chinese with its images. The Japanese originals are on Zenn. A generator kept outside this repository writes these files. `src/lib/advent.ts` reads them and the components give them their look, so a new day needs nothing but its files. The build stops if it cannot read one, and a test checks that every article is published with its whole text |
| `style.css`, `site.js`, `advent/2026/post.css` | The earlier look. The generated Advent files still name them, but no published page uses them |
| `fonts/` | Self-hosted Geist, Geist Mono and JetBrains Mono, under the SIL Open Font License 1.1 |
| `scripts/assemble.mjs` | Puts the static files beside the built pages in `dist/` and leaves the workshop out. It stops if the two would write the same file |
| `googlec725350222bbc818.html` | Proves ownership of the site to Google Search Console. Removing it drops the verification |
| `2b8c197bfd37cc3b7cdf15b17ff8e3dc.txt` | The IndexNow key. Run `node scripts/indexnow.mjs` after a deploy that adds or changes a page |
| `robots.txt`, `sitemap.xml` | For search engines. Run `node scripts/build-sitemap.mjs` after adding or removing a page (a test fails when it is out of date) |

## Components

Run `npm run dev` and open `/workshop/en/` (or `ja`, `zh`) for the catalog: every component in light and dark, at full width and at phone width. `npm run preview` shows the whole site as it would be published, with the workshop added.

| Path | What |
|---|---|
| `src/styles/tokens.css` | Every colour, typeface and spacing step. No other file may write a colour |
| `src/components/atoms`, `molecules`, `organisms` | The components. Each level is built only from the levels before it, and each component has a `.specimen.astro` that shows it in the catalog |
| `src/content/home.{en,ja,zh}.ts` | The words, one file per language, all held to one type. The markup exists once |
| `src/evidence/` | The programs, compiler output and counts the page quotes, with the release they come from |
| `src/components/adopted.json` | The components that have been looked at and accepted, each with a fingerprint of everything that shapes it |

A component starts as a draft. `npm run adopt` lists them, and `npm run adopt -- Button` accepts one. `npm test` fails when a published page uses a draft, directly or through another file, and when an adopted component or anything it is made from (a token, a smaller component, a quoted output) has changed since it was accepted.

## Keeping it true

Everything the pages quote is in `src/evidence/`, with the release or commit it was taken from. When one changes, change it there:

- `facts.json`: the counts on the home page, read at a release tag. Theorems are the `Theorem`, `Lemma` and `Corollary` statements in `proofs/**/*.v`, quoted only while `Admitted` and `Axiom` both count zero. The certified count is the header of `crates/almide-wasm/tests/golden/witness-fixtures.txt`, the corpus is the `.almd` files in `spec/wasm_cross/`, and the contracts are in `proofs/ledger-counts.toml`.
- `orders.almd`, `repair*`, `refused.txt`: real programs and real output from that release.
- `growth.json`: lines of Rust at each milestone, and commits by hour (author time, Japan), at the commit it names.
- `wrong.almd`: v0.29.0 prints `x is 1` for it when built for WebAssembly, and v0.30.0 prints `x is 9`.

The limits on the home page follow `docs/contracts/proven-vs-trusted.md` and `docs/design/DESIGN.md` in the compiler repository.

## Verification

```sh
npm ci
npm test
npx playwright install chromium
npm run verify
```

`npm test` builds the site first. It checks the component rules, the metadata of every main page, every local link and fragment on every published page, and the palette. `npm run verify` opens the pages at seven widths in both themes, and checks overflow, touch targets, theme, language switching, the story deck, and use without JavaScript. Set `CHROMIUM_PATH` to use an existing Chromium.
