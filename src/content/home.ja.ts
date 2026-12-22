import type { Home } from './home';
import { count, facts, url } from './shared';

const home: Home = {
  title: 'Almide — AIが書くコードのための静的型付き言語（WebAssembly・ネイティブ対応）',
  description: 'Almide（アルマイド）は、AIエージェントが書き、直すコードのための静的型付きプログラミング言語です。同じソースから WebAssembly を直接出力し、Rust を経由してネイティブの実行ファイルも作ります。間違いは、コンパイラが直し方と一緒に知らせます。',
  nav: 'メインナビゲーション', language: '言語', skip: '本文へ移動', theme: { light: 'ライトモードに切り替え', dark: 'ダークモードに切り替え' },
  links: [{ href: '/ja/story/', label: 'これまで' }, { href: url.docs, label: 'ドキュメント' }, { href: url.play, label: '試す' }],
  hero: {
    title: 'AIがコードを書く時代に、安心を届ける言語。',
    lead: '安全は、コンパイラが確かめます。自分で書いていないコードにも、頼れるように。',
    actions: [{ href: url.play, label: 'ブラウザで試す' }, { href: url.repo, label: 'GitHub でソースを見る' }],
  },
  bench: {
    checks: [
      { id: 'ownership', name: '所有権', asks: 'どの値も一度だけ解放され、そのあと使われないか', why: '関数 large が使ったメモリを返す記録を、1 つ消しました。返し忘れになるので、所有権の検査が止めます。' },
      { id: 'bounds', name: '境界', asks: 'リストの添字は、読む前に確かめられているか', why: 'リストを読む前に範囲を確かめた記録を消しました。確かめずに読むことになるので、境界の検査が止めます。' },
      { id: 'init', name: '初期化', asks: 'どの場所も、読まれる前に書かれているか', why: '2 つある場所のうち、片方に書き込んだ記録を消しました。空のまま読まれるので、初期化の検査が止めます。' },
      { id: 'fields', name: 'フィールド', asks: 'フィールドの読み書きは、レコードの形に合っているか', why: 'フィールドが 3 つしかない Order で、4 つ目を読むように変えました。フィールドの検査が止めます。' },
      { id: 'names', name: '名前', asks: '使われているものは、すべて定義されているか', why: '存在しない 27 番の関数を使うように変えました。名前の検査が止めます。' },
      { id: 'caps', name: '権限', asks: '宣言したもの以外に触れていないか', why: '関数 large が、宣言にないファイルの読み取りをするように変えました。権限の検査が止めます。' },
      { id: 'file', name: 'ファイル', asks: '証拠が書かれたときのファイルと、1 ビットも違わないか', why: 'orders.wasm の 1 ビットを反転しました。証拠を書いたときとは別のファイルなので、6 つの検査に入る前に止まります。' },
    ],
    pick: 'スイッチで 1 か所だけ壊すと、どの検査が止めるかがわかります。',
    bytes: `${count(facts.ordersBytes)} バイト`,
    breaks: (name: string) => `${name}を壊す`,
    stopped: (name: string) => `${name}で拒否`,
    reset: '元に戻す',
    accepted: `${facts.ordersWitnesses} 件の証拠を、すべて受理。`,
    caption: `このプログラムに対する almide ${facts.release.slice(1)} の出力です（抜粋）。${facts.ordersWitnesses} 件の証拠を、ここでは 6 つにまとめています。拒否の表示は、証拠かファイルを実際に 1 か所だけ書き換えて検査した出力です。`,
  },
  repair: {
    title: '間違えた行は、直し方と一緒に返ってくる',
    lead: '機械的に直せるものは almide fix が直します。書き手の意図を推測した直し方は、提案のままにします。',
    wrote: 'モデルが書いたコード', says: 'コンパイラの返事', fixed: 'almide fix のあと',
  },
  freed: {
    title: 'ガベージコレクタは、入っていない',
    lead: 'いつメモリを返すかは、ビルドのときに決まります。Perceus という方式の参照カウントで、コンパイラが解放の命令を直接入れます。所有権も、ライフタイムも、free も書きません。',
    wrote: '書いたコード', placed: 'コンパイラが入れた解放',
    stats: [{ value: '2,000万個', label: '作って捨てた文字列' }, { value: '0.4 MB', label: '始めから終わりまで、増えなかったメモリ' }, { value: '0 行', label: 'メモリのために書いたコード' }],
    caption: `almide ${facts.release.slice(1)} の WebAssembly を Node.js で動かした値です。count.wasm は出力された命令の抜粋で、番号を名前に替えています。ネイティブにも、ガベージコレクタは入りません。`,
  },
  plates: {
    title: 'コンパイラを信じなくていい',
    lead: 'コンパイラは、自分が何をしたかを証拠として書き出します。作り方の違う 4 つの検査器が、それを読みます。',
    items: [
      { name: 'Buildgate', what: 'Rust で別に書いた実装。', stops: '正しくないビルドを、ファイルが書かれる前に止めます。', where: '手元のマシンで動く' },
      { name: 'Byteanchor', what: 'できあがったファイルを開く。', stops: '実際にはない命令についての証拠を止めます。', where: 'CI で動く' },
      { name: 'Proofcast', what: '証明した規則を、プログラムにしたもの。', stops: 'すべてのテスト用プログラムで動かし、証明が紙の上だけで終わるのを防ぎます。', where: 'CI で動く' },
      { name: 'Proofcore', what: 'Rocq で証明した規則。', stops: '規則そのものの誤りを止めます。', where: 'CI で動く' },
    ],
  },
  same: {
    title: 'ソースは 1 つ、出力は同じ',
    lead: `ネイティブは Rust を経由し、WebAssembly は直接出力します。CI は ${count(facts.corpus)} 本のプログラムを両方で動かし、出力と終了コードを比べます。`,
    native: 'ネイティブ', wasm: 'WebAssembly', same: '2 つの出力は等しい',
  },
  stats: {
    items: [
      { value: count(facts.theorems), label: '検査器についての定理と補題。公理は足していません' },
      { value: count(facts.certifiedWasm), label: 'WebAssembly のビルドが全部検査済みになったテスト用プログラム' },
      { value: count(facts.contracts), label: '振る舞いについての約束。どれも実際に動くテストと結び付いています' },
      { value: `${facts.helloBytes} B`, label: 'WebAssembly にした hello world の大きさ' },
    ],
    source: `${facts.release}（コミット ${facts.commit}、${facts.date}）で数えた値です。約束の数は ${facts.contractsDate} 時点です。`,
  },
  edges: {
    title: 'まだ言い切れないこと',
    nowLabel: 'いま', nextLabel: '目指す形',
    rows: [
      { topic: '証拠が覆う範囲', now: '所有権、リストの添字、レコードとタプル、名前、権限。マップの中身と、ランタイム自身の処理には証拠がありません。', next: '出荷するファイルに、説明のつかないメモリの読み書きが残らない。' },
      { topic: 'ネイティブのビルド', now: '証拠を判定するのはプロジェクト側の検証で、手元のビルドではありません。rustc は信頼しています。', next: '検査済みの 1 つの中間形式から、両方のターゲットを作る。' },
      { topic: '書きやすさ', now: '同じ条件で、ほかの言語と比べた結果がありません。', next: 'その比較表があり、Almide が首位にいる。' },
      { topic: '意図どおりか', now: 'すべての検査を通っても、計算が間違っていることはあります。', next: 'ここは、これからもテストの仕事です。' },
    ],
  },
  start: {
    title: 'どこで壊れるか、見てください',
    lead: 'Almide は 1.0 より前で、既知のバグがあります。何か壊れたら、issue を送ってもらえるのがいちばん助かります。',
    copy: 'コピー', copied: 'コピー済み',
    needs: 'macOS と Linux 用です。リリースの検証に GitHub CLI を使います。',
    play: 'Playground を開く',
  },
  footer: {
    note: 'このページの文章は、AIアシスタントで下書きし、リポジトリと照らして確かめたものです。',
    nav: 'そのほか', links: [{ href: '/ja/about/', label: 'Almide とは' }, { href: url.design, label: 'Almide がある理由' }, { href: url.trust, label: '証明と信頼の境界' }, { href: url.issues, label: 'issue' }],
  },
};
export default home;
