import type { Story } from './story';
import { url } from './shared';
import { growth } from '../lib/growth';

const story: Story = {
  title: 'Almide — 迄今为止', description: '2026 年 3 月到 12 月，每个月新学会了什么。',
  region: '迄今为止的故事（幻灯片）', tabs: '幻灯片列表', prev: '上一页', next: '下一页', count: '/',
  mar: {
    tab: '3 月', when: '3 月 7 日', title: '开始做一门不让 AI 迷路的语言',
    lead: 'AI 会把各种语言的写法混在一起，比如 null、nil 和 None。所以，第一条规则就是：同一个意思，原则上只有一种写法。',
    from: '译自 3 月 7 日 18:59 第一次提交的规格书。当时的名字还是 Selmite', line: ['不是为了自由书写的语言，', '而是为了正确收敛的语言'],
    pillars: [{ name: '可预测', means: '下一步能写的东西很少' }, { name: '就近可懂', means: '需要的信息就在旁边' }, { name: '可修复', means: '出错时，改法几乎只有一种' }, { name: '简短', means: '严格，但不冗长' }],
  },
  apr: {
    tab: '4 月', when: '4 月 21 日', title: '语言模型在浏览器里跑起来了',
    lead: '动工第 46 天。用 Almide 写的推理程序编译成 WebAssembly，跑起了 17 亿参数的模型。同一个月，语音识别模型 Whisper 也跑通了。',
    asked: 'The capital of Japan is', said: 'Tokyo',
    stats: [{ value: '17 亿', label: '模型的参数量' }, { value: '32 KB', label: '程序的大小' }, { value: '只用 CPU', label: '没有用到 GPU' }],
    link: { href: 'https://almide.github.io/bonsai-almide/', label: '打开演示（模型 248 MB）' },
  },
  may: {
    tab: '5 月', when: '5 月 26 日', title: '速度、体积、内存、证明，四天完成。',
    lead: '不用垃圾回收器，而是选择了 Perceus：由编译器决定在哪里释放内存。第 80 天的第一个证明，证的就是这个设计。',
    days: [
      { date: '5 月 23 日', what: '速度', value: '1:1', note: '与 Rust 的 WebAssembly 持平' },
      { date: '5 月 24 日', what: '体积', value: '336 B', note: 'hello world 的大小' },
      { date: '5 月 25 日', what: 'Perceus', value: '0', note: '条手写标注，没有 GC' },
      { date: '5 月 26 日', what: '证明', value: 'Lean 4', note: '分配的内存全部得到释放' },
    ],
  },
  jun: {
    tab: '6 月', when: '6 月 7 日', title: '在哪里运行，答案都一样',
    lead: '一份源代码，同时生成原生程序和 WebAssembly。v0.25.0 给“两者一致”的 58 条承诺编了号，并逐条附上能运行的证据。',
    ways: ['原生', 'WebAssembly', 'Node.js 上的 WebAssembly'], same: '三者输出相同',
  },
  jul: {
    tab: '7 月', when: '7 月 15 日', title: '每次构建，都附带证书',
    lead: '从 v0.29.0 起，每次输出 WebAssembly 都会检查证书。检查方法本身的正确性，有经过机器验证的证明。',
    passed: '通过', total: 'CERTIFIED — 44 项中 44 项通过',
    checks: [{ name: '所有权', asks: '每个值只释放一次，之后不再使用' }, { name: '边界', asks: '每次读取列表前，都检查过下标' }, { name: '初始化', asks: '每个位置在读取之前都已写入' }, { name: '字段', asks: '每次字段访问都符合记录的布局' }, { name: '名称', asks: '用到的一切都有定义' }, { name: '权限', asks: '只触及声明过的内容' }],
  },
  aug: {
    tab: '8 月', when: '8 月 8 日', title: '5000 万行，0.95 秒',
    lead: '读取 632 MB 文本，算出每个地点的最低、平均和最高值。代码里没有线程和锁，却能并行运行，只用 2 MB 内存。',
    rows: [{ what: '逐行读取并汇总', seconds: 15.2, value: '15.2 秒' }, { what: '拆分和更新合并成一次扫描', seconds: 8.2, value: '8.2 秒' }, { what: '把文件分开，8 路并行', seconds: 1.27, value: '1.27 秒' }, { what: '12 路并行', seconds: 0.95, value: '0.95 秒' }],
    caption: '8 月 8 日用开发中的版本测得。M4 Pro Mac，原生',
  },
  sep: {
    tab: '9 月', when: '9 月 27 日', title: '就这么多，一个 HTTP 服务器',
    lead: 'v0.64.0 加入了路由。处理请求的就是普通函数，不启动服务器也能测试。',
    labels: ['用浏览器或 curl 访问', '未知的 URL 自动返回 404，不用写代码'],
  },
  oct: {
    tab: '10 月', when: '10 月 10 日', title: 'Hello World，这就是全部',
    lead: '这是 v0.67.0 输出的整个 WebAssembly 文件，没有省略。绿色部分就是“Hello, World!”。',
    size: '325', unit: '字节', note: '打印的指令和管理内存的部件都在里面。只要环境支持 WASI，就能直接运行。',
  },
  nov: {
    tab: '11 月', when: '11 月 29 日', title: '标准库，逐个检查过',
    lead: '发布 v0.70.0 时，逐个函数检查：原生和 WebAssembly 的答案是否一致，有没有多余的复制，有没有残留的内存。',
    label: '个函数，在两种输出上都检查过',
  },
  dec: {
    tab: '12 月', when: '12 月 9 日', title: '可以碰哪里，由你决定',
    lead: '可以写明 AI 写的代码能读哪个文件夹。只要有一行越界，v0.71.0 就会在运行之前拒绝。',
    labels: ['授予的权限：只能读 ./data', '构建的结果'],
  },
  hope: {
    tab: '12 月', when: '现在', title: '读不完代码的那一天，该信任什么',
    lead: '三月的一个周末开始做的语言，现在还在做。代码已经多到连我也读不完。于是，我一点点加上不用读也能确认的办法。',
    line: ['为 AI 写的软件，', '造出可以信任的方法。'],
    why: 'AI 写软件的时代已经开始，信任这些软件的方法却还没有齐备：得到证明的只是一部分，其余还靠测试。我认为，把缺少的部分造出来，就是这门语言的工作。',
    actions: [{ href: url.play, label: '在浏览器中试用' }, { href: '/zh/advent/2026/', label: 'Advent Calendar' }],
  },
  advent: { title: '故事还在继续，每天一篇', lead: '单数日运行给你看，双数日解说前一天的原理。一直写到 12 月 25 日。', open: '打开日历', latest: '最新文章' },
  footer: `曲线是 Rust 代码行数，取自到 ${growth.commit} 为止的提交历史。输出来自实际运行当时发布的编译器：9 月用 v0.64.0，其余用 v0.71.1。4 月和 8 月的数字是当天的记录。文字由 AI 助手协助起草，并对照历史记录核查。`,
};
export default story;
