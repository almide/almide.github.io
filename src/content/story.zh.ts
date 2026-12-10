import type { Story } from './story';
import { count, release, url } from './shared';
import { growth, night } from '../lib/growth';

const story: Story = {
  title: 'Almide — 274 天', description: '274 天，从 1 万行到 78 万行。舍弃了什么，错发了什么，又变成了什么。',
  region: '迄今为止的故事（幻灯片）', tabs: '幻灯片列表', prev: '上一页', next: '下一页', sources: '出处', count: '/',
  cover: {
    tab: '开始', when: '12 月 5 日', title: '274 天，从 1 万行到 78 万行。',
    lead: '舍弃了什么，错发了什么，又变成了什么。一切都留在仓库自己的历史里。',
    stats: [
      { value: count(growth.commits), label: `次提交，分布在 ${growth.days} 天中的 ${growth.activeDays} 天` },
      { value: count(growth.releases), label: '次发布，第一次在第 2 天' },
      { value: '77 倍', label: 'Rust 代码行数的增长' },
    ],
    sources: [{ href: 'https://github.com/almide/almide/releases', label: '全部发布' }, { href: 'https://github.com/almide/almide/commits/develop/', label: '提交历史' }],
  },
  cuts: {
    tab: '舍弃', when: '3 月 28 日', title: '11 天里，舍弃了 7 样东西',
    lead: '两个目标并不是最初的计划。不断添加，不断舍弃，最后留下的就是这两个。',
    items: [{ name: '++', version: 'v0.7.0' }, { name: 'uuid 和 crypto', version: 'v0.8.0' }, { name: 'JavaScript 输出', version: 'v0.9.0' }, { name: 'do 块', version: 'v0.9.1' }, { name: 'newtype', version: 'v0.9.3' }, { name: '隐式转换', version: 'v0.9.4' }, { name: 'TypeScript 输出', version: 'v0.9.5' }],
    left: '留下来的', kept: ['原生', 'WebAssembly'],
    sources: [{ href: release('v0.9.5'), label: '最后一次舍弃：v0.9.5' }],
  },
  core: {
    tab: '核心', when: '5 月 26 日', title: '速度、体积、内存、证明，四天完成。',
    lead: '第一个证明出现在第 80 天，证明的是内存管理的设计。如今的检查都由此发展而来。',
    days: [
      { date: '5 月 23 日', what: '速度', value: '1:1', note: '与 Rust 的 WebAssembly 持平' },
      { date: '5 月 24 日', what: '体积', value: '336 B', note: 'hello world 的大小' },
      { date: '5 月 25 日', what: '内存', value: '0', note: '条需要手写的标注，也没有 GC' },
      { date: '5 月 26 日', what: '证明', value: 'Lean 4', note: '分配的内存全部得到释放' },
    ],
    sources: [{ href: release('v0.23.3'), label: 'v0.23.3' }, { href: release('v0.23.4'), label: 'v0.23.4' }, { href: release('v0.23.9'), label: 'v0.23.9' }, { href: release('v0.23.10'), label: 'v0.23.10' }],
  },
  wrong: {
    tab: '出错', when: '7 月 16 日', title: '本该安全的版本，给出了错误答案',
    lead: 'v0.29.0 把经过验证的编译器设为默认。它丢掉了这次写入，显示构建已验证，却没有任何提示。',
    code: '程序', printed: 'v0.29.0 的输出', expected: 'v0.30.0 的输出', said: '构建显示为“v1-verified”', fixed: '第二天',
    took: '下一次发布的标题写明了这件事：“0.29.0’s silent wrong values fixed”（修复 0.29.0 悄悄产生的错误值）。',
    sources: [{ href: release('v0.29.0'), label: 'v0.29.0（7 月 15 日）' }, { href: release('v0.30.0'), label: 'v0.30.0（7 月 16 日）' }],
  },
  green: {
    tab: '绿灯', when: '7 月 30 日', title: '16 项检查亮着绿灯，里面却是空的',
    lead: '之后，我重新检查了这些检查本身。其中 16 项什么都没测就通过了。',
    label: '16 盏里面空空的绿灯',
    cases: ['有一项，从来每次运行都跳过了自己。', '有一项，写好之后从未被调用。', '有一项，中途停下也会报告通过。'],
    sources: [{ href: release('v0.40.0'), label: 'v0.40.0：绿灯不能再说谎' }, { href: release('v0.49.0'), label: 'v0.49.0：收回 4.4 倍的提速' }],
  },
  night: {
    tab: '夜晚', when: '11 月 7 日', title: '我睡着的时候，它还在增长',
    lead: '写代码的是智能体。十周里代码翻了一倍，超出了我能读完的量。如今的整个设计，就是为了回答这个问题。',
    value: count(night), label: '次提交发生在午夜到早上 6 点之间', axis: '一天中的时刻（日本时间）', chart: '各时刻的提交次数',
    sources: [{ href: release('v0.60.0'), label: 'v0.60.0（315,364 行）' }, { href: release('v0.69.1'), label: 'v0.69.1（662,638 行）' }],
  },
  now: {
    tab: '现在', when: '12 月 5 日', title: '于是，第一句话变了',
    lead: '它起初是一门让 AI 容易书写的语言，后来成了一门在 AI 出错时告诉你的语言。',
    sentences: [
      { when: '3 月', quote: 'A programming language designed for LLM code generation.', means: '为 LLM 代码生成而设计的语言' },
      { when: '8 月', quote: 'The language where LLM edits survive.', means: '让 LLM 的修改存活下来的语言' },
      { when: '11 月', quote: 'When the model is wrong, the compiler names the fix.', means: '模型出错时，编译器指出该怎么改' },
    ],
    actions: [{ href: url.play, label: '在浏览器中试用' }, { href: '/zh/advent/2026/', label: '在 Advent Calendar 中继续阅读' }],
    sources: [{ href: 'https://github.com/almide/almide/blob/v0.1.0/README.md', label: 'v0.1.0 的 README' }, { href: 'https://github.com/almide/almide/blob/v0.60.0/README.md', label: 'v0.60.0' }, { href: 'https://github.com/almide/almide/blob/v0.69.0/README.md', label: 'v0.69.0' }],
  },
  footer: `数量来自 ${growth.commit} 时的提交历史，两段输出来自实际运行当时发布的编译器。文字由 AI 助手协助起草，并对照历史记录核查。`,
};
export default story;
