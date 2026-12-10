import type { Story } from './story';
import { count, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274日', description: '274日で、1万行から78万行へ。何を捨て、何を間違えて出し、何に変わったか。',
  region: 'これまでの話（スライド）', tabs: 'スライドの一覧', prev: '前のスライド', next: '次のスライド', count: '/',
  cover: {
    tab: 'はじめに', when: '12月5日', title: '274日で、1万行から78万行へ。',
    lead: '何を捨て、何を間違えて出し、何に変わったか。すべて、リポジトリの履歴に残っています。',
    stats: [
      { value: count(growth.commits), label: `コミット。${growth.days}日のうち${growth.activeDays}日にあります` },
      { value: count(growth.releases), label: 'リリース。最初の1つは2日目でした' },
      { value: '77倍', label: 'Rust の行数の伸び' },
    ],
  },
  cuts: {
    tab: '捨てる', when: '3月28日', title: '11日間で、7つ捨てた',
    lead: '2つのターゲットは、最初からの計画ではありません。足しては捨てて、最後に残ったのがこの2つでした。',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid と crypto', version: 'v0.8.0' }, { name: 'JavaScript 出力', version: 'v0.9.0' }, { name: 'do ブロック', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: '暗黙の型変換', version: 'v0.9.4' }, { name: 'TypeScript 出力', version: 'v0.9.5' }],
    left: '残ったもの', kept: ['ネイティブ', 'WebAssembly'],
  },
  core: {
    tab: '芯', when: '5月26日', title: '速さ、小ささ、メモリ、証明。4日間で。',
    lead: '最初の証明が入ったのは、80日目でした。メモリ管理の設計についての証明です。いまの検査は、ここから育ちました。',
    days: [
      { date: '5月23日', what: '速さ', value: '1:1', note: 'Rust の WebAssembly に並ぶ' },
      { date: '5月24日', what: '小ささ', value: '336 B', note: 'hello world の大きさ' },
      { date: '5月25日', what: 'メモリ', value: '0', note: '書く注釈の数。GC もなし' },
      { date: '5月26日', what: '証明', value: 'Lean 4', note: '確保した分は、すべて解放' },
    ],
  },
  wrong: {
    tab: '間違い', when: '7月16日', title: '安全なはずの版が、間違った答えを出した',
    lead: 'v0.29.0 で、検証つきのコンパイラを既定にしました。それがこの書き込みを捨て、検証済みと表示して、何も言いませんでした。',
    code: 'プログラム', printed: 'v0.29.0 の出力', expected: 'v0.30.0 の出力', said: '表示は「v1-verified」', fixed: '翌日',
  },
  green: {
    tab: '緑', when: '7月30日', title: '緑の検査16個が、何も測っていなかった',
    lead: 'そのあと、検査のほうを調べました。16個は「合格」と表示するだけでした。たとえば、こうです。',
    passed: '合格',
    cases: [
      { name: 'output-parity', truth: '一度も動かず、毎回自分を飛ばしていた' },
      { name: 'frees-churn', truth: 'どこからも呼ばれていなかった' },
      { name: 'wasm cross-target', truth: '途中で止まっても、合格にしていた' },
      { name: 'exercises', truth: 'もう無いフォルダを探していた' },
      { name: 'receipt.sh', truth: 'FAIL と書いて、成功で終わっていた' },
      { name: 'measured-TCB', truth: '答えを、検査する相手から写していた' },
    ],
  },
  night: {
    tab: '夜', when: '11月7日', title: '寝ているあいだも、増え続けた',
    lead: '書いていたのはエージェントです。10週間で倍になり、私が読める量を超えました。いまの設計は、この問題に答えるためのものです。',
    value: count(night), label: '午前0時から6時までに入ったコミット', axis: '1日の時刻（日本時間）', chart: '時刻ごとのコミット数',
  },
  now: {
    tab: 'いま', when: '12月5日', title: '最後に捨てたのは、最初の目標だった',
    lead: '強いモデルに書かせると、どの言語でもほぼ満点で、「書きやすさ」の差は示せませんでした。大事なのは、間違えたときに何が起きるかです。',
    before: 'AI が書きやすい言語',
    after: 'AI が間違えたら、どこをどう直すかまで教える言語',
    actions: [{ href: url.play, label: 'ブラウザで試す' }, { href: '/ja/advent/2026/', label: 'アドベントカレンダー' }],
  },
  advent: { title: '続きは、毎日1本の記事で', lead: '奇数の日は動かして見せ、偶数の日は前の日の仕組みを解説します。12月25日まで続きます。', open: 'カレンダーを開く', latest: '新しい記事' },
  footer: `数はコミットの履歴（${growth.commit} 時点）から、2つの出力は当時のリリースを実際に動かして取りました。文章は AI アシスタントで下書きし、履歴と照らして確かめたものです。`,
};
export default story;
