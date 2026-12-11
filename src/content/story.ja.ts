import type { Story } from './story';
import { count, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274日', description: '274日で、1万行から78万行へ。何を捨て、何を間違えて出し、何に変わったか。',
  region: 'これまでの話（スライド）', tabs: 'スライドの一覧', prev: '前のスライド', next: '次のスライド', count: '/',
  mar: {
    tab: '3月', when: '3月28日', title: '始めた月に、7つ捨てた',
    lead: '最初のコミットは3月7日で、3日目には1万行ありました。足しては捨てて、月末に残ったターゲットがこの2つです。',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid と crypto', version: 'v0.8.0' }, { name: 'JavaScript 出力', version: 'v0.9.0' }, { name: 'do ブロック', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: '暗黙の型変換', version: 'v0.9.4' }, { name: 'TypeScript 出力', version: 'v0.9.5' }],
    left: '残ったもの', kept: ['ネイティブ', 'WebAssembly'],
  },
  apr: {
    tab: '4月', when: '4月17日', title: 'エラーが、足す1行を言うようになった',
    lead: '直すのが AI なら、説明よりも、貼れる1行のほうが役に立ちます。',
    before: '4月15日の v0.14.5', after: '4月17日の v0.14.6',
  },
  may: {
    tab: '5月', when: '5月26日', title: '速さ、小ささ、メモリ、証明。4日間で。',
    lead: '最初の証明が入ったのは、80日目でした。メモリ管理の設計についての証明です。いまの検査は、ここから育ちました。',
    days: [
      { date: '5月23日', what: '速さ', value: '1:1', note: 'Rust の WebAssembly に並ぶ' },
      { date: '5月24日', what: '小ささ', value: '336 B', note: 'hello world の大きさ' },
      { date: '5月25日', what: 'メモリ', value: '0', note: '書く注釈の数。GC もなし' },
      { date: '5月26日', what: '証明', value: 'Lean 4', note: '確保した分は、すべて解放' },
    ],
  },
  jun: {
    tab: '6月', when: '6月7日', title: '同じプログラムが、違う答えを出していた',
    lead: 'b を変えただけなのに、WebAssembly では a まで変わりました。この月に、2つの出力がそろう約束へ番号を付け、1つずつ証拠を付けました。',
    native: 'ネイティブ', wasm: 'WebAssembly', differ: '違う', fixed: '5月31日の v0.23.12 の出力です。6月7日の v0.25.0 からは、どちらも 1 になりました。',
  },
  jul: {
    tab: '7月', when: '7月16日', title: '安全なはずの版が、間違った答えを出した',
    lead: 'v0.29.0 で、検証つきのコンパイラを既定にしました。それがこの書き込みを捨て、検証済みと表示して、何も言いませんでした。',
    code: 'プログラム', printed: 'v0.29.0 の出力', expected: 'v0.30.0 の出力', said: '表示は「v1-verified」', fixed: '翌日',
  },
  checks: {
    tab: '7月', when: '7月30日', title: '緑の検査16個が、何も測っていなかった',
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
  aug: {
    tab: '8月', when: '8月6日', title: '「!」を、省けなくした',
    lead: '失敗したら関数を抜ける「!」を、コンパイラが黙って補っていました。どこで抜けるのかが、書いた人にも見えませんでした。',
    before: '8月5日の v0.53.6：黙って補い、途中で終わる', after: '8月6日の v0.55.0：ビルドを止めて、書かせる',
  },
  sep: {
    tab: '9月', when: '9月24日', title: '正しく答えながら、漏らし続けていた',
    lead: '失敗して途中で抜ける道だけ、メモリの片づけを忘れていました。答えは合っているので、動かして測るまで分かりません。',
    rows: [
      { version: 'v0.61.1', when: '9月1日', what: '途中で抜けると、何も片づけない', mb: 192, value: '192 MB' },
      { version: 'v0.62.0', when: '9月8日', what: '文字列は片づける。結果の入れ物が残る', mb: 224, value: '224 MB' },
      { version: 'v0.63.0', when: '9月24日', what: '全部片づける', mb: 0.4375, value: '0.4 MB' },
    ],
    caption: '同じ関数を 100 万回失敗させたあとの、WebAssembly のメモリ',
  },
  oct: {
    tab: '10月', when: '10月3日', title: '動いている仕組みを、3回捨てた',
    lead: 'WebAssembly を出す仕組みは、作り直すたびに前の代を消してきました。v0.66.0 で消した3代目も、まだ動いていました。直す場所を1つにするためです。',
    items: [{ name: '初代', version: 'v0.9.0' }, { name: '2代目 59,470行', version: 'v0.33.0' }, { name: '3代目 28,033行', version: 'v0.66.0' }],
    left: '残ったもの', kept: ['4代目'],
  },
  nov: {
    tab: '11月', when: '11月7日', title: '寝ているあいだも、増え続けた',
    lead: '書いていたのはエージェントです。10週間で倍になり、私が読める量を超えました。いまの設計は、この問題に答えるためのものです。',
    value: count(night), label: '午前0時から6時までに入ったコミット', axis: '1日の時刻（日本時間）', chart: '時刻ごとのコミット数',
  },
  dec: {
    tab: '12月', when: '12月5日', title: '最後に捨てたのは、最初の目標だった',
    lead: '強いモデルに書かせると、どの言語でもほぼ満点で、「書きやすさ」の差は示せませんでした。大事なのは、間違えたときに何が起きるかです。',
    before: 'AI が書きやすい言語',
    after: 'AI が間違えたら、どこをどう直すかまで教える言語',
    actions: [{ href: url.play, label: 'ブラウザで試す' }, { href: '/ja/advent/2026/', label: 'アドベントカレンダー' }],
  },
  advent: { title: '続きは、毎日1本の記事で', lead: '奇数の日は動かして見せ、偶数の日は前の日の仕組みを解説します。12月25日まで続きます。', open: 'カレンダーを開く', latest: '新しい記事' },
  footer: `数はコミットの履歴（${growth.commit} 時点）から、2つの出力は当時のリリースを実際に動かして取りました。文章は AI アシスタントで下書きし、履歴と照らして確かめたものです。`,
};
export default story;
