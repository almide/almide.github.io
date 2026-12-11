import type { Story } from './story';
import { count, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274日', description: '274日で、1万行から78万行へ。何を捨て、何を間違えて出し、何に変わったか。',
  region: 'これまでの話（スライド）', tabs: 'スライドの一覧', prev: '前のスライド', next: '次のスライド', count: '/',
  mar: {
    tab: '3月', when: '3月7日', title: 'AI を迷わせない言語を、作り始めた',
    lead: 'AI は、null と nil と None のような、言語ごとに違う書き方を混ぜてきます。そこで、最初の決まりは「同じ意味の書き方は、原則1つ」でした。',
    from: '3月7日 18:59、最初のコミットの仕様書から。当時の名前は Selmite', line: ['自由に書くための', '言語ではなく、', '正しく収束するための', '言語'],
    pillars: [{ name: '予測できる', means: '次に書くものが、狭く絞れる' }, { name: '近くで分かる', means: '必要な情報が、そばにある' }, { name: '直せる', means: '間違えても、直し方が1つに近い' }, { name: '短い', means: '厳しくても、長くならない' }],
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
    tab: '6月', when: '6月7日', title: 'b を書き換えたら、a まで変わった',
    lead: '同じプログラムなのに、WebAssembly では a まで 99 でした。この月に、2つの出力がそろう約束へ番号を付け、1つずつ証拠を付けました。',
    native: 'ネイティブ', wasm: 'WebAssembly', differ: '違う', fixed: '5月31日の v0.23.12 の出力です。6月7日の v0.25.0 からは、どちらも 1 になりました。',
  },
  jul: {
    tab: '7月', when: '7月16日', title: '「検証済み」と表示して、間違えた',
    lead: '検証つきのコンパイラを既定にした版です。9 を書き込む行を捨てて、何も言いませんでした。',
    stamp: 'v1-verified', shown: 'v0.29.0 の出力', fixed: '正しくは x is 9。翌日の v0.30.0 で直しました',
  },
  checks: {
    tab: '7月', when: '7月30日', title: '合格16個。測ったもの、0個。',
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
