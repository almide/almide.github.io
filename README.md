# almide.github.io

The landing page for [Almide](https://github.com/almide/almide), served at <https://almide.github.io/>.

Plain HTML and CSS, no build step. (The next version is being built from components in `src/`; see [Components](#components). Until it replaces these pages, nothing in `src/` is published as a page.) A small optional script remembers the colour scheme; every page and language link works without JavaScript.

The pages are set like an exhibition catalogue, in one type family. Titles, numerals, labels and code are Geist Mono, light and tightly tracked, with wide margins; reading text is Geist. Each section's number stands large in a left gutter on wide screens, and a code sample is hung like a work on a wall: dark, with a soft shadow and a numbered caption ("Fig. 3 — orders.almd"). Almide retains its original teal/green palette in both light and dark modes.

Both faces are self-hosted, so every device shows the same type. Japanese and Chinese text falls through to the system gothic of its own language. JetBrains Mono stays in the stack behind Geist Mono for any glyph Geist Mono lacks; the two share an advance width, so columns still line up.

`style.css` carries the design to every page, so the story and the Advent Calendar pages change with it and need no markup of their own. Two figures are part of the overview's markup, in all three languages: the ringed mark beside the title (the logo is inlined there so that it follows the page's theme) and the two-target figure in section 07. Both are decorative and hidden from assistive technology, because the text beside them says the same thing. The mark's four labels stay in English on the Japanese and Chinese pages, as part of the drawing.

| Path | What |
|---|---|
| `index.html` | English page |
| `ja/index.html` | Japanese page |
| `zh/index.html` | Simplified Chinese page (`zh-Hans`) |
| `story/index.html`, `ja/story/index.html`, `zh/story/index.html` | Development history in all three languages, as 15 slides that scroll sideways: the cover, two charts and one slide per chapter. Each slide ends with links to the releases, README versions and articles it mentions. The pointer to the Advent Calendar sits under the slides, whichever one is in view |
| `advent/2026/index.html`, `ja/advent/2026/index.html`, `zh/advent/2026/index.html` | Advent Calendar 2026 index in all three languages. A title becomes a link on the day it is published |
| `advent/2026/dayNN/index.html`, `zh/advent/2026/dayNN/index.html` | The English and Simplified Chinese editions of each day's article, with their figures in `advent/2026/images/` and `zh/advent/2026/images/`. The Japanese originals are on Zenn, and the Japanese index links there. These pages are generated from the article drafts, which are kept outside this repository, and committed as static HTML |
| `advent/2026/post.css` | Styles for the article pages, built on the tokens in `style.css` |
| `site.js` | Optional theme preference and section-aware language switching |
| `story.js` | Optional controls for the story slides: the arrow buttons and keys, the marker on the numbered rail, the slide's address in the URL, and a deck as tall as the slide in view. Without it the slides still scroll and snap, and the rail and the links under each slide still move between them |
| `style.css` | Shared styles (light and dark) |
| `favicon.svg` | Logo, same file as the docs site |
| `fonts/` | Self-hosted Geist Mono for titles, numerals, labels and code, Geist for reading text, and JetBrains Mono as the fallback behind Geist Mono. All three are under the SIL Open Font License 1.1; `Geist-OFL.txt` and `JetBrainsMono-OFL.txt` are the license texts |
| `googlec725350222bbc818.html` | Proves ownership of the site to Google Search Console. Removing it drops the verification |
| `2b8c197bfd37cc3b7cdf15b17ff8e3dc.txt` | The IndexNow key. Run `node scripts/indexnow.mjs` after a deploy that adds or changes a page; it announces every page in the two live sitemaps to Bing and the engines that share its feed |
| `robots.txt`, `sitemap.xml` | For search engines. `sitemap.xml` lists every page in this repository; run `node scripts/build-sitemap.mjs` after adding or removing a page (a test fails when it is out of date). `robots.txt` also names the docs site's sitemap, because one robots file serves the whole host |

## Components

`src/` holds the component library the next version of the site is assembled from, built with Astro. Run `npm run dev` and open `/workshop/en/` (or `ja`, `zh`) for the catalog: every component in light and dark, at full width and at phone width. `/workshop/en/home/` is a trial home page made from them.

| Path | What |
|---|---|
| `src/styles/tokens.css` | Every colour, typeface and spacing step. No other file may write a colour |
| `src/components/atoms`, `molecules`, `organisms` | The components. Each level is built only from the levels before it, and each component has a `.specimen.astro` that shows it in the catalog |
| `src/content/home.{en,ja,zh}.ts` | The words, one file per language, all held to one type. The markup exists once |
| `src/evidence/` | The programs, compiler output and counts the page quotes, with the release they come from |
| `src/components/adopted.json` | The components that have been looked at and accepted, each with a fingerprint of everything that shapes it |

A component starts as a draft. `npm run adopt` lists them, and `npm run adopt -- Button` accepts one. `npm test` fails when a published page uses a draft, directly or through another file, and when an adopted component or anything it is made from (a token, a smaller component, a quoted output) has changed since it was accepted.

## Keeping it true

Every technical statement on the page is taken from the compiler repository. When one of these changes, the page changes with it:

- The evidence counts in the hero (theorems, certified programs, standard library functions and Wasm size) and the commit they are dated to. The certified count is the header of `crates/almide-wasm/tests/golden/witness-fixtures.txt`. The Rust count is the header of `proofs/native-verified-floor.txt`. The corpus size is the number of `.almd` files in `spec/wasm_cross/`. Read all three from `origin/develop`, not from a working branch. The theorem count is the number of `Theorem`, `Lemma` and `Corollary` statements in `proofs/*.v`; it is only quoted while `Admitted` and `Axiom` both count zero there.
- The diagnostics in section 05 are real compiler output (`almide check`, `almide fix`).
- The code sample in section 02 must pass `almide check` and print the shown output with `almide run --target wasm`.
- Section 06 mirrors `docs/contracts/proven-vs-trusted.md` and `docs/design/MEMORY-SAFETY.md`.

## Preview

Open `index.html` in a browser, or serve the repository with any static HTTP server.

## Verification

```sh
npm ci
npm test
npx playwright install chromium
npm run verify
```

The dependency-free static tests check all six pages, metadata, local links and assets, preserved Chinese code examples, and theme controls with unavailable storage. Browser verification checks eight widths (320, 360, 375, 390, 740, 768, 1024 and 1440 px) in both themes, JavaScript-disabled navigation, missing assets, theme persistence, language switches, section anchors and Back/Forward. Screenshots are written to `test-results/`. Set `CHROMIUM_PATH` to use an existing Chromium executable.

The Verify website workflow runs these checks on pull requests and pushes to `main`, and keeps screenshots as an artifact. GitHub Pages continues to publish the static root from `main`; this workflow does not change the deployment source.

When editing shared navigation or content, update English, Japanese and Simplified Chinese together. Language links keep the corresponding Home or Story route, and home-page section anchors stay the same across languages.

## Mobile reading

On phones, navigation stays visible at readable sizes and scrolls with the page, so a fixed header does not cover the article. Small screens use full-width primary links and single-column evidence rows. Diagrams remain horizontally scrollable instead of shrinking their labels, with localized swipe hints and keyboard focus. Stacked comparison rows repeat their column labels.
