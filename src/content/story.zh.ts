import type { Story } from './story';
import { count, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274 天', description: '274 天，从 1 万行到 78 万行。舍弃了什么，错发了什么，又变成了什么。',
  region: '迄今为止的故事（幻灯片）', tabs: '幻灯片列表', prev: '上一页', next: '下一页', count: '/',
  mar: {
    tab: '3 月', when: '3 月 28 日', title: '开始的那个月，就舍弃了 7 样东西',
    lead: '第一次提交是 3 月 7 日，第三天已有 1 万行。不断添加，不断舍弃，到月底留下的目标就是这两个。',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid 和 crypto', version: 'v0.8.0' }, { name: 'JavaScript 输出', version: 'v0.9.0' }, { name: 'do 块', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: '隐式转换', version: 'v0.9.4' }, { name: 'TypeScript 输出', version: 'v0.9.5' }],
    left: '留下来的', kept: ['原生', 'WebAssembly'],
  },
  apr: {
    tab: '4 月', when: '4 月 17 日', title: '错误信息开始说出该加哪一行',
    lead: '同一个错误，交给相隔两天的两个版本。如果负责修改的是 AI，一行能直接粘贴的代码比解释更有用。',
    before: '4 月 15 日的 v0.14.5', after: '4 月 17 日的 v0.14.6',
  },
  may: {
    tab: '5 月', when: '5 月 26 日', title: '速度、体积、内存、证明，四天完成。',
    lead: '第一个证明出现在第 80 天，证明的是内存管理的设计。如今的检查都由此发展而来。',
    days: [
      { date: '5 月 23 日', what: '速度', value: '1:1', note: '与 Rust 的 WebAssembly 持平' },
      { date: '5 月 24 日', what: '体积', value: '336 B', note: 'hello world 的大小' },
      { date: '5 月 25 日', what: '内存', value: '0', note: '条需要手写的标注，也没有 GC' },
      { date: '5 月 26 日', what: '证明', value: 'Lean 4', note: '分配的内存全部得到释放' },
    ],
  },
  jun: {
    tab: '6 月', when: '6 月 7 日', title: '同一个程序，给出了两个答案',
    lead: '改的只是 b，在 WebAssembly 上 a 却也变了。这个月，我给“两种输出一致”的每条承诺编了号，并逐条附上证据。',
    native: '原生', wasm: 'WebAssembly', differ: '不相等', fixed: '这是 5 月 31 日 v0.23.12 的输出。从 6 月 7 日的 v0.25.0 起，两边都是 1。',
  },
  jul: {
    tab: '7 月', when: '7 月 16 日', title: '本该安全的版本，给出了错误答案',
    lead: 'v0.29.0 把经过验证的编译器设为默认。它丢掉了这次写入，显示构建已验证，却没有任何提示。',
    code: '程序', printed: 'v0.29.0 的输出', expected: 'v0.30.0 的输出', said: '构建显示为“v1-verified”', fixed: '第二天',
  },
  checks: {
    tab: '7 月', when: '7 月 30 日', title: '16 项绿色检查，什么都没有测',
    lead: '之后，我回头检查了这些检查本身。其中 16 项只是显示“通过”。例如：',
    passed: '通过',
    cases: [
      { name: 'output-parity', truth: '从未真正运行，每次都跳过自己' },
      { name: 'frees-churn', truth: '没有任何地方调用它' },
      { name: 'wasm cross-target', truth: '中途停下，也报告通过' },
      { name: 'exercises', truth: '在找一个早已删除的文件夹' },
      { name: 'receipt.sh', truth: '写下 FAIL，却以成功退出' },
      { name: 'measured-TCB', truth: '答案是从被检查的文件里抄来的' },
    ],
  },
  aug: {
    tab: '8 月', when: '8 月 6 日', title: '原本可以省略的“!”，不能再省略',
    lead: '失败时离开函数的“!”，以前由编译器悄悄补上。函数会在哪里结束，连写的人也看不见。',
    before: '8 月 5 日的 v0.53.6：悄悄补上，中途结束', after: '8 月 6 日的 v0.55.0：停止构建，要求写出来',
  },
  sep: {
    tab: '9 月', when: '9 月 24 日', title: '答案正确，内存却一直在泄漏',
    lead: '只有失败后中途离开的那条路，忘了清理内存。答案是对的，所以不实际测量就发现不了。',
    rows: [
      { version: 'v0.61.1', when: '9 月 1 日', what: '中途离开时，什么都不清理', mb: 192, value: '192 MB' },
      { version: 'v0.62.0', when: '9 月 8 日', what: '清理字符串，结果的外壳还留着', mb: 224, value: '224 MB' },
      { version: 'v0.63.0', when: '9 月 24 日', what: '全部清理', mb: 0.4375, value: '0.4 MB' },
    ],
    caption: '同一个函数失败 100 万次之后的 WebAssembly 内存',
  },
  oct: {
    tab: '10 月', when: '10 月 3 日', title: '还能用的部分，舍弃了三次',
    lead: '输出 WebAssembly 的部分每重写一次，就删掉上一代。v0.66.0 删除第 3 代时，它依然能用。这样需要修改的地方只有一处。',
    items: [{ name: '第 1 代', version: 'v0.9.0' }, { name: '第 2 代 59,470 行', version: 'v0.33.0' }, { name: '第 3 代 28,033 行', version: 'v0.66.0' }],
    left: '留下来的', kept: ['第 4 代'],
  },
  nov: {
    tab: '11 月', when: '11 月 7 日', title: '我睡着的时候，它还在增长',
    lead: '写代码的是智能体。十周里代码翻了一倍，超出了我能读完的量。如今的整个设计，就是为了回答这个问题。',
    value: count(night), label: '次提交发生在午夜到早上 6 点之间', axis: '一天中的时刻（日本时间）', chart: '各时刻的提交次数',
  },
  dec: {
    tab: '12 月', when: '12 月 5 日', title: '最后舍弃的，是最初的目标',
    lead: '用强模型来写，几乎每种语言都接近满分，“容易书写”的差别无法证明。重要的是，写错之后会发生什么。',
    before: '一门让 AI 容易书写的语言',
    after: '一门在 AI 出错时，告诉你该改哪里、怎么改的语言',
    actions: [{ href: url.play, label: '在浏览器中试用' }, { href: '/zh/advent/2026/', label: 'Advent Calendar' }],
  },
  advent: { title: '故事还在继续，每天一篇', lead: '单数日运行给你看，双数日解说前一天的原理。一直写到 12 月 25 日。', open: '打开日历', latest: '最新文章' },
  footer: `数量来自 ${growth.commit} 时的提交历史，两段输出来自实际运行当时发布的编译器。文字由 AI 助手协助起草，并对照历史记录核查。`,
};
export default story;
