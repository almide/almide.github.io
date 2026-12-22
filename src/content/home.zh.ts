import type { Home } from './home';
import { count, facts, url } from './shared';

const home: Home = {
  title: 'Almide — 面向 AI 编写代码的静态类型语言，编译为 WebAssembly 和原生程序',
  description: 'Almide 是一门静态类型编程语言，面向由 AI 智能体编写和修改的代码。同一份源码可直接编译为 WebAssembly，也可经由 Rust 生成原生可执行文件。模型写错时，编译器会指出并给出修复方法。',
  nav: '主导航', language: '语言', skip: '跳到正文', theme: { light: '切换为浅色模式', dark: '切换为深色模式' },
  links: [{ href: '/zh/story/', label: '开发历程' }, { href: url.docs, label: '文档' }, { href: url.play, label: '在线试用' }],
  hero: {
    title: '一门为 AI 编写代码的时代带来安心的语言。',
    lead: '安全由编译器来检查。即使不是自己写的代码，也能放心依靠。',
    actions: [{ href: url.play, label: '在浏览器中试用' }, { href: url.repo, label: '在 GitHub 查看源码' }],
  },
  bench: {
    checks: [
      { id: 'ownership', name: '所有权', asks: '每个值是否只释放一次，之后不再使用？', why: '删掉了函数 large 归还内存的那条记录。内存没有归还，所以所有权检查将其拦下。' },
      { id: 'bounds', name: '边界', asks: '每次读取列表前，是否都检查了下标？', why: '删掉了读取列表前检查范围的记录。读取变成了未经检查，所以边界检查将其拦下。' },
      { id: 'init', name: '初始化', asks: '每个位置在读取之前是否都已写入？', why: '共有两个位置，删掉了写入其中一个的记录。它会在空着时被读取，所以初始化检查将其拦下。' },
      { id: 'fields', name: '字段', asks: '每次字段访问是否符合记录的布局？', why: 'Order 只有三个字段，证据被改成读取第四个。字段检查将其拦下。' },
      { id: 'names', name: '名称', asks: '用到的一切是否都有定义？', why: '证据被改成使用并不存在的 27 号函数。名称检查将其拦下。' },
      { id: 'caps', name: '权限', asks: '是否只触及声明过的内容？', why: '函数 large 被改成读取文件，而它从未声明过。权限检查将其拦下。' },
      { id: 'file', name: '文件', asks: '它是否就是写证据时的那个文件，一个比特都不差？', why: '翻转了 orders.wasm 的一个比特。它已经不是证据所描述的文件，所以在六项检查开始之前就被拦下。' },
    ],
    pick: '用开关只破坏一处，就能看到是哪项检查将其拦下。',
    bytes: `${count(facts.ordersBytes)} 字节`,
    breaks: (name: string) => `破坏：${name}`,
    stopped: (name: string) => `拒绝：${name}`,
    reset: '恢复原状',
    accepted: `${facts.ordersWitnesses} 条证据，全部接受。`,
    caption: `almide ${facts.release.slice(1)} 对这个程序的输出（节选）。这里把 ${facts.ordersWitnesses} 条证据归为六类。拒绝的内容，是把证据或文件真的改动一处之后检查得到的输出。`,
  },
  repair: {
    title: '写错的那一行，会带着改法回来',
    lead: '能机械修复的，由 almide fix 直接修改。需要猜测作者意图的，只作为建议。',
    wrote: '模型写的代码', says: '编译器的答复', fixed: '运行 almide fix 之后',
  },
  freed: {
    title: '里面没有垃圾回收器',
    lead: '何时归还内存，在构建时就已决定。编译器采用 Perceus 式的引用计数，把释放指令直接写进代码。你不用写所有权、生命周期，也不用写 free。',
    wrote: '你写的代码', placed: '编译器放进去的释放',
    stats: [{ value: '2000 万个', label: '创建后又丢弃的字符串' }, { value: '0.4 MB', label: '从头到尾没有增长的内存' }, { value: '0 行', label: '为内存而写的代码' }],
    caption: `在 Node.js 上运行 almide ${facts.release.slice(1)} 输出的 WebAssembly 测得。count.wasm 一栏是输出指令的节选，编号已换成名字。原生程序里同样没有垃圾回收器。`,
  },
  plates: {
    title: '不必信任编译器',
    lead: '编译器会写下证据，说明自己做了什么。四个以不同方式构建的检查器会读取这些证据。',
    items: [
      { name: 'Buildgate', what: '用 Rust 独立编写的实现。', stops: '在写出文件之前，拦下有问题的构建。', where: '在你的电脑上运行' },
      { name: 'Byteanchor', what: '打开最终生成的文件。', stops: '拦下指向不存在指令的证据。', where: '在 CI 中运行' },
      { name: 'Proofcast', what: '经过证明的规则，做成了程序。', stops: '在每个测试程序上运行，不让证明只停留在纸面。', where: '在 CI 中运行' },
      { name: 'Proofcore', what: '在 Rocq 中证明的规则。', stops: '拦下规则本身的错误。', where: '在 CI 中运行' },
    ],
  },
  same: {
    title: '一份源码，输出相同',
    lead: `原生代码经由 Rust 生成，WebAssembly 则直接输出。CI 在两者上运行 ${count(facts.corpus)} 个程序，比较输出和退出码。`,
    native: '原生', wasm: 'WebAssembly', same: '两份输出相等',
  },
  stats: {
    items: [
      { value: count(facts.theorems), label: '条关于检查器的定理和引理，没有添加公理' },
      { value: count(facts.certifiedWasm), label: '个测试程序的 WebAssembly 构建已全部通过认证' },
      { value: count(facts.contracts), label: '项行为承诺，每一项都对应实际运行的测试' },
      { value: `${facts.helloBytes} B`, label: 'hello world 编译为 WebAssembly 后的大小' },
    ],
    source: `统计自 ${facts.release}，提交 ${facts.commit}（${facts.date}）。承诺数量统计于 ${facts.contractsDate}。`,
  },
  edges: {
    title: '目前还不能保证的事',
    nowLabel: '现在', nextLabel: '目标',
    rows: [
      { topic: '证据覆盖的范围', now: '所有权、列表下标、记录和元组、名称、权限。映射的内部以及运行时自身的例程没有证据。', next: '发布的文件中，不留下任何无法解释的内存访问。' },
      { topic: '原生构建', now: '证据在项目自己的验证中判断，而不是在你的构建中；rustc 是被信任的。', next: '两个目标共用一种经过检查的中间形式。' },
      { topic: '是否好写', now: '还没有在相同条件下与其他语言比较的结果。', next: '有这样一张表，并且 Almide 排在首位。' },
      { topic: '是否符合意图', now: '程序可以通过所有检查，却仍然算出错误的结果。', next: '这一点始终是测试的工作。' },
    ],
  },
  start: {
    title: '看看它会在哪里出问题',
    lead: 'Almide 尚未到 1.0，存在已知 bug。如果你遇到问题，提交 issue 是最有帮助的反馈。',
    copy: '复制', copied: '已复制',
    needs: '适用于 macOS 和 Linux。安装程序使用 GitHub CLI 验证发布包。',
    play: '打开在线试用',
  },
  footer: {
    note: '本页文字由 AI 助手协助起草，并对照仓库核查。',
    nav: '更多', links: [{ href: '/zh/about/', label: 'Almide 是什么' }, { href: url.design, label: 'Almide 为何存在' }, { href: url.trust, label: '已证明与被信任' }, { href: url.issues, label: 'issue' }],
  },
};
export default home;
