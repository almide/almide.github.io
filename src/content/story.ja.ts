import type { Story } from './story';
import { count, release, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274日', description: '274日で、1万行から78万行へ。何を捨て、何を間違えて出し、何に変わったか。',
  region: 'これまでの話（スライド）', tabs: 'スライドの一覧', prev: '前のスライド', next: '次のスライド', sources: '出典', count: '/',
  cover: {
    tab: 'はじめに', when: '12月5日', title: '274日で、1万行から78万行へ。',
    lead: '何を捨て、何を間違えて出し、何に変わったか。すべて、リポジトリの履歴に残っています。',
    stats: [
      { value: count(growth.commits), label: `コミット。${growth.days}日のうち${growth.activeDays}日にあります` },
      { value: count(growth.releases), label: 'リリース。最初の1つは2日目でした' },
      { value: '77倍', label: 'Rust の行数の伸び' },
    ],
    sources: [{ href: 'https://github.com/almide/almide/releases', label: 'すべてのリリース' }, { href: 'https://github.com/almide/almide/commits/develop/', label: 'コミットの履歴' }],
  },
  cuts: {
    tab: '捨てる', when: '3月28日', title: '11日間で、7つ捨てた',
    lead: '2つのターゲットは、最初からの計画ではありません。足しては捨てて、最後に残ったのがこの2つでした。',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid と crypto', version: 'v0.8.0' }, { name: 'JavaScript 出力', version: 'v0.9.0' }, { name: 'do ブロック', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: '暗黙の型変換', version: 'v0.9.4' }, { name: 'TypeScript 出力', version: 'v0.9.5' }],
    left: '残ったもの', kept: ['ネイティブ', 'WebAssembly'],
    sources: [{ href: release('v0.9.5'), label: '最後に捨てた v0.9.5' }],
  },
  core: {
    tab: '芯', when: '5月26日', title: '速さ、小ささ、メモリ、証明。4日間で。',
    lead: '最初の証明が入ったのは、80日目でした。メモリ管理の設計についての証明です。いまの検査は、ここから育ちました。',
    days: [
      { date: '5月23日', what: '速さ', value: '1:1', note: 'Rust の WebAssembly に並ぶ' },
      { date: '5月24日', what: '小ささ', value: '336 B', note: 'hello world の大きさ' },
      { date: '5月25日', what: 'メモリ', value: '0', note: '書く注釈の数。GC もなし' },
      { date: '5月26日', what: '証明', value: 'Lean 4', note: '確保したものは、すべて解放される' },
    ],
    sources: [{ href: release('v0.23.3'), label: 'v0.23.3' }, { href: release('v0.23.4'), label: 'v0.23.4' }, { href: release('v0.23.9'), label: 'v0.23.9' }, { href: release('v0.23.10'), label: 'v0.23.10' }],
  },
  wrong: {
    tab: '間違い', when: '7月16日', title: '安全なはずの版が、間違った答えを出した',
    lead: 'v0.29.0 で、検証つきのコンパイラを既定にしました。それがこの書き込みを捨て、検証済みと表示して、何も言いませんでした。',
    code: 'プログラム', printed: 'v0.29.0 の出力', expected: 'v0.30.0 の出力', said: '表示は「v1-verified」', fixed: '翌日',
    took: '次のリリースの題に、そう書きました。「0.29.0’s silent wrong values fixed（0.29.0 が黙って出した間違った値を修正）」',
    sources: [{ href: release('v0.29.0'), label: 'v0.29.0（7月15日）' }, { href: release('v0.30.0'), label: 'v0.30.0（7月16日）' }],
  },
  green: {
    tab: '緑', when: '7月30日', title: '16個の検査は、緑のまま空だった',
    lead: 'そのあと、検査そのものを調べ直しました。16個が、何も測らずに通っていました。',
    label: '中身のない、16個の緑のランプ',
    cases: ['1つは、これまでの全部の実行で、自分を飛ばしていました。', '1つは、書かれたまま、どこからも呼ばれていませんでした。', '1つは、途中で止まっても合格と報告していました。'],
    sources: [{ href: release('v0.40.0'), label: 'v0.40.0：緑はもう嘘をつけない' }, { href: release('v0.49.0'), label: 'v0.49.0：4.4倍の高速化を返上' }],
  },
  night: {
    tab: '夜', when: '11月7日', title: '寝ているあいだも、増え続けた',
    lead: '書いていたのはエージェントです。10週間で倍になり、私が読める量を超えました。いまの設計は、この問題に答えるためのものです。',
    value: count(night), label: '午前0時から6時までに入ったコミット', axis: '1日の時刻（日本時間）', chart: '時刻ごとのコミット数',
    sources: [{ href: release('v0.60.0'), label: 'v0.60.0（315,364行）' }, { href: release('v0.69.1'), label: 'v0.69.1（662,638行）' }],
  },
  now: {
    tab: 'いま', when: '12月5日', title: 'だから、最初の一文が変わった',
    lead: 'AI が書きやすい言語として始まり、AI が間違えたときにそう言う言語になりました。',
    sentences: [
      { when: '3月', quote: 'A programming language designed for LLM code generation.', means: 'LLM のコード生成のために設計した言語' },
      { when: '8月', quote: 'The language where LLM edits survive.', means: 'LLM の編集が生き残る言語' },
      { when: '11月', quote: 'When the model is wrong, the compiler names the fix.', means: 'モデルが間違えたとき、コンパイラが直し方を名指しする' },
    ],
    actions: [{ href: url.play, label: 'ブラウザで試す' }, { href: '/ja/advent/2026/', label: '続きをアドベントカレンダーで読む' }],
    sources: [{ href: 'https://github.com/almide/almide/blob/v0.1.0/README.md', label: 'v0.1.0 の README' }, { href: 'https://github.com/almide/almide/blob/v0.60.0/README.md', label: 'v0.60.0' }, { href: 'https://github.com/almide/almide/blob/v0.69.0/README.md', label: 'v0.69.0' }],
  },
  footer: `数はコミットの履歴（${growth.commit} 時点）から、2つの出力は当時のリリースを実際に動かして取りました。文章は AI アシスタントで下書きし、履歴と照らして確かめたものです。`,
};
export default story;
