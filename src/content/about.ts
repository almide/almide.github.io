import type { Lang } from '../lib/lang';
import { install } from './shared';

// Each question is written the way people ask it, and each first sentence answers it alone.
// Numbers carry their date and source. Check them against docs/benchmarks/README.md in almide/almide.
type Item = { id: string; q: string; a: string };
export type About = { title: string; description: string; heading: string; contents: string; link: string; items: Item[] };

const repo = 'https://github.com/almide/almide';
const doc = (path: string, label: string) => `<a href="${repo}/blob/develop/docs/${path}">${label}</a>`;
const dojo = '<a href="https://github.com/almide/almide-dojo">almide-dojo</a>';
const run = '<a href="https://github.com/almide/almide-dojo/commit/137c75c1ca">137c75c1</a>';
const shell = `<pre tabindex="0" data-title="shell"><code>${install}\nalmide run hello.almd\nalmide run hello.almd --target wasm</code></pre>`;
const scores = (head: string[]) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody><tr><td>Llama 3.3 70B (fp8-fast)</td><td>32/38 (84%)</td><td>16/38 (42%)</td></tr><tr><td>Llama 3.1 8B</td><td>19/38 (50%)</td><td>13/38 (34%)</td></tr></tbody></table></div>`;

export const about: Record<Lang, About> = {
  en: {
    title: 'What is Almide? A statically typed language for AI-written code, compiled to WebAssembly and native',
    description: 'Almide is a statically typed programming language for code that AI agents write and edit. One source compiles directly to WebAssembly and, through Rust, to native binaries. Its LLM success rate is measured daily.',
    heading: 'What is Almide?', contents: 'Questions', link: 'What is Almide?',
    items: [
      { id: 'what', q: 'What is Almide?', a: '<p>Almide is a statically typed programming language for code that AI agents write and edit. One source file (<code>.almd</code>) compiles directly to WebAssembly and, through Rust, to native binaries. When the model gets something wrong, the compiler reports it before the program runs and names the fix where one is known.</p><p>It is open source under MIT or Apache 2.0, and it is pre-1.0.</p>' },
      { id: 'llm', q: 'How is Almide designed for LLMs?', a: `<p>Almide is designed so that a model’s mistake becomes a compiler error the model can act on.</p><ul><li><strong>Types on every function.</strong> A <code>match</code> that forgets a case does not compile.</li><li><strong>Errors that carry a repair.</strong> <code>almide fix</code> applies the mechanical ones.</li><li><strong>Effects are visible.</strong> A function that reads a file or the network is an <code>effect fn</code>, and a failure is passed on with <code>!</code>, never silently.</li><li><strong>Edits can be judged first.</strong> <code>almide apply --dry-run</code> runs the tests before and after an edit and refuses one that deletes a test.</li></ul><p>For agents there are also an MCP server and a Claude Code plugin (${doc('mcp.md', 'setup')}).</p>` },
      { id: 'measured', q: 'How well do LLMs write Almide?', a: `<p>On 21 December 2026, Llama 3.3 70B solved 32 of 38 tasks (84%) in Almide with up to three retries on compiler feedback, and 16 of 38 (42%) on the first attempt.</p>${scores(['Model', 'Solved within 3 retries', 'First attempt'])}<p>These are open-weight models, chosen because the daily run can reach them without a private key. The project measures itself with ${dojo}, and the run is committed (${run}), so the table can be recomputed. How it is measured: ${doc('benchmarks/README.md', 'What is measured')}.</p>` },
      { id: 'wasm', q: 'Does Almide compile to WebAssembly?', a: `<p>Yes. Almide has its own WebAssembly emitter: <code>almide build app.almd --target wasm</code> writes the file directly, without going through Rust or LLVM. The output is a WASI module that runs on stock runtimes such as Wasmtime. A hello world is 325 bytes, and there is no garbage collector in the file.</p><p>CI compares what the WebAssembly and native builds print and how they exit. Where the two may differ is listed in the ${doc('contracts/README.md', 'behaviour contracts')}.</p>` },
      { id: 'verify', q: 'What does almide verify prove?', a: `<p><code>almide verify</code> checks evidence the compiler recorded about a WebAssembly file: ownership, index bounds, names and capabilities. A separate program, <code>almide-verify</code>, does the checking, and the evidence is tied to the file by its SHA-256.</p><p>It does not prove that the program computes what you meant, nor that the whole file is memory-safe. The boundary is written down in ${doc('contracts/proven-vs-trusted.md', 'Proven vs trusted')}.</p>` },
      { id: 'fit', q: 'When should I not use Almide?', a: '<p>Do not choose Almide yet if you need a large package ecosystem, a stable 1.0 or long-term support. It is a young language with known bugs, and only the latest release line is supported. It suits small WebAssembly modules, tools that agents write, and experiments in checking AI-written code.</p>' },
      { id: 'start', q: 'How do I try Almide?', a: `<p>The <a href="https://almide.github.io/playground/">playground</a> runs the compiler in your browser. To install it on macOS or Linux (the installer needs the GitHub CLI):</p>${shell}<p>If a model will write the code, give it <a href="https://raw.githubusercontent.com/almide/almide/main/llms.txt">llms.txt</a> or the ${doc('CHEATSHEET.md', 'cheatsheet')} first.</p>` },
    ],
  },
  ja: {
    title: 'Almide とは？ AI が書くコードのための静的型付き言語（WebAssembly とネイティブに対応）',
    description: 'Almide（アルマイド）は、AI エージェントが書き、直すコードのための静的型付きプログラミング言語です。同じソースから WebAssembly を直接出力し、Rust を経由してネイティブの実行ファイルも作ります。LLM がどれだけ書けるかを毎日測っています。',
    heading: 'Almide とは？', contents: '質問', link: 'Almide とは',
    items: [
      { id: 'what', q: 'Almide とは何ですか？', a: '<p>Almide（アルマイド）は、AI エージェントが書き、直すコードのための静的型付きプログラミング言語です。1つのソース（<code>.almd</code>）から、WebAssembly を直接出力し、Rust を経由してネイティブの実行ファイルも作ります。モデルが間違えると、コンパイラが実行前に知らせ、直し方が分かるものはそれも示します。</p><p>MIT または Apache 2.0 のオープンソースで、まだ 1.0 より前のバージョンです。</p>' },
      { id: 'llm', q: 'LLM 向けに、どう設計されていますか？', a: `<p>モデルの間違いが、モデル自身で直せるコンパイルエラーになるように設計しています。</p><ul><li><strong>すべての関数に型を書く。</strong> 場合分けを忘れた <code>match</code> はコンパイルできません。</li><li><strong>エラーに直し方が付く。</strong> 機械的に直せるものは <code>almide fix</code> が直します。</li><li><strong>副作用が見える。</strong> ファイルやネットワークを読む関数は <code>effect fn</code> と書き、失敗は <code>!</code> で明示して伝えます。</li><li><strong>編集を先に判定できる。</strong> <code>almide apply --dry-run</code> は編集の前後でテストを動かし、テストを消す編集を拒みます。</li></ul><p>エージェント向けに、MCP サーバーと Claude Code のプラグインもあります（${doc('mcp.md', '設定方法')}）。</p>` },
      { id: 'measured', q: 'LLM は Almide をどれだけ書けますか？', a: `<p>2026 年 12 月 21 日の計測では、Llama 3.3 70B が 38 課題のうち 32 課題（84%）を、コンパイラの指摘を受けた3回までのやり直しで解きました。1回目で解けたのは 16 課題（42%）です。</p>${scores(['モデル', '3回までのやり直しで', '1回目で'])}<p>毎日の計測で秘密鍵なしに使える、公開モデルで測っています。測っているのは Almide のプロジェクト自身です。道具は ${dojo}、記録は ${run} に公開してあり、計算し直せます。測り方は${doc('benchmarks/README.md', '計測の説明')}にあります。</p>` },
      { id: 'wasm', q: 'WebAssembly に対応していますか？', a: `<p>はい。Almide は WebAssembly を出力する部分を自前で持っています。<code>almide build app.almd --target wasm</code> は、Rust も LLVM も通さずにファイルを直接書き出します。出力は WASI のモジュールで、Wasmtime などの一般的な実行環境で動きます。Hello World は 325 バイトで、ガベージコレクタは入っていません。</p><p>WebAssembly 版とネイティブ版の表示と終了のしかたは、CI で突き合わせています。違いがありうる場所は${doc('contracts/README.md', '振る舞いの契約')}に載せています。</p>` },
      { id: 'verify', q: 'almide verify は何を証明しますか？', a: `<p><code>almide verify</code> は、コンパイラが WebAssembly のファイルについて残した記録を確かめます。対象は、所有権、添字の範囲、名前、権限です。確かめるのは <code>almide-verify</code> という別のプログラムで、記録は SHA-256 でファイルと結び付けてあります。</p><p>プログラムが意図どおりの答えを出すことや、ファイル全体のメモリ安全までは証明しません。境目は${doc('contracts/proven-vs-trusted.md', '証明したものと信頼しているもの')}に書いてあります。</p>` },
      { id: 'fit', q: '使わないほうがよいのは、どんなときですか？', a: '<p>豊富なパッケージ、安定した 1.0、長期のサポートが必要なら、まだ選ばないでください。若い言語で、分かっている不具合もあり、サポートするのは最新のリリース系列だけです。小さな WebAssembly モジュール、エージェントに書かせる道具、AI が書いたコードを確かめる実験に向いています。</p>' },
      { id: 'start', q: 'どうやって試せますか？', a: `<p><a href="https://almide.github.io/playground/">プレイグラウンド</a>なら、ブラウザの中でコンパイラが動きます。macOS と Linux には次のように入れます（GitHub CLI が必要です）。</p>${shell}<p>モデルに書かせるときは、先に <a href="https://raw.githubusercontent.com/almide/almide/main/llms.txt">llms.txt</a> か${doc('CHEATSHEET.md', 'チートシート')}を渡してください。</p>` },
    ],
  },
  zh: {
    title: 'Almide 是什么？面向 AI 编写代码的静态类型语言，可编译为 WebAssembly 和原生程序',
    description: 'Almide 是一门静态类型编程语言，面向由 AI 智能体编写和修改的代码。同一份源码可直接编译为 WebAssembly，也可经由 Rust 生成原生可执行文件。LLM 的编写成功率每天都在测量。',
    heading: 'Almide 是什么？', contents: '问题', link: 'Almide 是什么',
    items: [
      { id: 'what', q: 'Almide 是什么？', a: '<p>Almide 是一门静态类型编程语言，面向由 AI 智能体编写和修改的代码。同一份源码（<code>.almd</code>）可直接编译为 WebAssembly，也可经由 Rust 生成原生可执行文件。模型写错时，编译器会在运行之前指出，并在已知修复方法时给出修复。</p><p>它以 MIT 或 Apache 2.0 许可开源，目前还没有到 1.0。</p>' },
      { id: 'llm', q: 'Almide 为 LLM 做了哪些设计？', a: `<p>Almide 的设计目标，是让模型的错误变成模型自己能处理的编译错误。</p><ul><li><strong>每个函数都写明类型。</strong>漏掉分支的 <code>match</code> 无法编译。</li><li><strong>错误信息附带修复。</strong>可以机械修复的由 <code>almide fix</code> 完成。</li><li><strong>副作用看得见。</strong>读取文件或网络的函数写作 <code>effect fn</code>，失败用 <code>!</code> 明确传递。</li><li><strong>可以先判定编辑。</strong><code>almide apply --dry-run</code> 在编辑前后运行测试，并拒绝删除测试的编辑。</li></ul><p>面向智能体，还提供 MCP 服务器和 Claude Code 插件（${doc('mcp.md', '设置方法')}）。</p>` },
      { id: 'measured', q: 'LLM 写 Almide 的效果如何？', a: `<p>在 2026 年 12 月 21 日的测量中，Llama 3.3 70B 借助编译器反馈，在最多 3 次重试内完成了 38 道题中的 32 道（84%），第一次就完成的有 16 道（42%）。</p>${scores(['模型', '3 次重试以内', '第一次'])}<p>使用的是开放权重模型，因为每日测量无需私有密钥即可调用。测量由 Almide 项目自己进行，工具是 ${dojo}，记录已公开（${run}），可以重新计算。测量方法见${doc('benchmarks/README.md', '测量说明')}。</p>` },
      { id: 'wasm', q: 'Almide 能编译为 WebAssembly 吗？', a: `<p>能。Almide 有自己的 WebAssembly 生成器：<code>almide build app.almd --target wasm</code> 直接写出文件，不经过 Rust 或 LLVM。输出是 WASI 模块，可以在 Wasmtime 等通用运行时上运行。Hello World 只有 325 字节，文件里没有垃圾回收器。</p><p>CI 会比较 WebAssembly 版和原生版的输出与退出方式。可能不同的地方列在${doc('contracts/README.md', '行为契约')}里。</p>` },
      { id: 'verify', q: 'almide verify 证明了什么？', a: `<p><code>almide verify</code> 检查编译器为 WebAssembly 文件留下的证据：所有权、下标范围、名称和权限。检查由独立程序 <code>almide-verify</code> 完成，证据通过 SHA-256 与文件绑定。</p><p>它不证明程序算出的就是你想要的结果，也不证明整个文件内存安全。边界写在${doc('contracts/proven-vs-trusted.md', '已证明与受信任的部分')}里。</p>` },
      { id: 'fit', q: '什么时候不适合用 Almide？', a: '<p>如果需要丰富的软件包、稳定的 1.0 或长期支持，现在还不要选择 Almide。它是一门年轻的语言，存在已知缺陷，并且只支持最新的发布系列。它适合小型 WebAssembly 模块、由智能体编写的工具，以及检查 AI 代码的实验。</p>' },
      { id: 'start', q: '如何试用 Almide？', a: `<p><a href="https://almide.github.io/playground/">在线试用</a>会在浏览器中运行编译器。在 macOS 或 Linux 上这样安装（安装程序需要 GitHub CLI）：</p>${shell}<p>让模型写代码时，请先把 <a href="https://raw.githubusercontent.com/almide/almide/main/llms.txt">llms.txt</a> 或${doc('CHEATSHEET.md', '速查表')}交给它。</p>` },
    ],
  },
};
