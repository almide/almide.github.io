import type { Story } from './story';
import { growth } from '../lib/growth';

const story: Story = {
  title: 'Almide — これまで', description: '2026年3月から12月まで。月ごとに、何ができるようになったか。',
  region: 'これまでの話（スライド）', tabs: 'スライドの一覧', prev: '前のスライド', next: '次のスライド', count: '/',
  mar: {
    tab: '3月', when: '3月7日', title: 'AI を迷わせない言語を、作り始めた',
    lead: 'AI は、null と nil と None のような、言語ごとに違う書き方を混ぜてきます。そこで、最初の決まりは「同じ意味の書き方は、原則1つ」でした。',
    from: '3月7日 18:59、最初のコミットの仕様書から。当時の名前は Selmite', line: ['自由に書くための', '言語ではなく、', '正しく収束するための', '言語'],
    pillars: [{ name: '予測できる', means: '次に書くものが、狭く絞れる' }, { name: '近くで分かる', means: '必要な情報が、そばにある' }, { name: '直せる', means: '間違えても、直し方が1つに近い' }, { name: '短い', means: '厳しくても、長くならない' }],
  },
  apr: {
    tab: '4月', when: '4月21日', title: '言語モデルが、ブラウザで動いた',
    lead: '作り始めて46日目。Almide で書いた推論のプログラムを WebAssembly にして、17億パラメータのモデルを動かしました。同じ月に、音声認識の Whisper も動いています。',
    asked: 'The capital of Japan is', said: 'Tokyo',
    stats: [{ value: '17億', label: 'モデルのパラメータ数' }, { value: '32 KB', label: 'プログラムの大きさ' }, { value: 'CPU だけ', label: 'GPU は使っていません' }],
    link: { href: 'https://almide.github.io/bonsai-almide/', label: 'デモを開く（モデルは 248 MB）' },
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
    tab: '6月', when: '6月7日', title: 'どこで動かしても、同じ答え',
    lead: '1つのソースから、ネイティブと WebAssembly の両方を出します。v0.25.0 で、2つがそろうという約束58個に番号を付け、1つずつ動く証拠を付けました。',
    ways: ['ネイティブ', 'WebAssembly', 'Node.js の WebAssembly'], same: '3つとも同じ出力',
  },
  jul: {
    tab: '7月', when: '7月15日', title: 'ビルドのたびに、証明書が付く',
    lead: 'v0.29.0 から、WebAssembly を出すたびに証明書を検査します。検査の数え方が正しいことは、機械が確かめた証明で裏づけています。',
    passed: '合格', total: 'CERTIFIED — 44件のうち44件が合格',
    checks: [{ name: '所有権', asks: 'どの値も一度だけ解放され、そのあと使われない' }, { name: '境界', asks: 'リストの添字は、読む前に確かめられている' }, { name: '初期化', asks: 'どの場所も、読まれる前に書かれている' }, { name: 'フィールド', asks: '読み書きは、レコードの形に合っている' }, { name: '名前', asks: '使われているものは、すべて定義されている' }, { name: '権限', asks: '宣言したもの以外に触れていない' }],
  },
  aug: {
    tab: '8月', when: '8月8日', title: '5,000万行を、0.95秒で',
    lead: '632 MB のテキストを読んで、地点ごとの最低・平均・最高を出す集計です。スレッドもロックも書かずに、並列で動きます。使うメモリは 2 MB です。',
    rows: [{ what: '1行ずつ読んで集計する', seconds: 15.2, value: '15.2秒' }, { what: '分割と更新を、1回の走査にまとめる', seconds: 8.2, value: '8.2秒' }, { what: 'ファイルを分けて、8並列', seconds: 1.27, value: '1.27秒' }, { what: '12並列', seconds: 0.95, value: '0.95秒' }],
    caption: '8月8日の開発中のビルドで測った記録。M4 Pro の Mac、ネイティブ',
  },
  sep: {
    tab: '9月', when: '9月27日', title: 'これだけで、HTTP サーバー',
    lead: 'v0.64.0 で、ルーターが入りました。処理はふつうの関数なので、サーバーを立てなくてもテストできます。',
    labels: ['ブラウザや curl から呼ぶと', '知らない URL には、何も書かなくても 404'],
  },
  oct: {
    tab: '10月', when: '10月10日', title: 'Hello World の、これが全部',
    lead: 'v0.67.0 が出した WebAssembly ファイルの中身です。省略していません。緑の所が「Hello, World!」です。',
    size: '325', unit: 'バイト', note: '画面に出す命令も、メモリを扱う部品も、この中に入っています。WASI のある環境なら、そのまま動きます。',
  },
  nov: {
    tab: '11月', when: '11月29日', title: '標準ライブラリを、1つずつ確かめた',
    lead: 'v0.70.0 では、ネイティブと WebAssembly で同じ答えになるか、無駄なコピーがないか、メモリが残らないかを、関数ごとに調べました。',
    label: '個の関数が、両方の出力で確認済み',
  },
  dec: {
    tab: '12月', when: '12月9日', title: '触ってよい場所を、決めて渡す',
    lead: 'AI が書いたコードに、どのフォルダまで読ませるかを書けます。範囲の外に触る行があれば、v0.71.0 は動かす前に断ります。',
    labels: ['渡した権限：読んでよいのは ./data だけ', 'ビルドした結果'],
  },
  advent: { title: '続きは、毎日1本の記事で', lead: '奇数の日は動かして見せ、偶数の日は前の日の仕組みを解説します。12月25日まで続きます。', open: 'カレンダーを開く', latest: '新しい記事' },
  footer: `グラフは Rust の行数で、コミット ${growth.commit} までの履歴から取りました。出力は、9月は当時の v0.64.0、ほかは v0.71.1 を実際に動かしたものです。4月と8月の数字は、その日の記録です。文章は AI アシスタントで下書きし、履歴と照らして確かめています。`,
};
export default story;
