import { createContext, useContext, type ReactNode } from 'react'

export type Lang = 'zh' | 'en'

export interface Pair {
  zh: string
  en: string
}

const LangContext = createContext<Lang>('zh')

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export function useLang(): Lang {
  return useContext(LangContext)
}

/** 返回一个取词函数：t(pair) 按当前语言取 zh / en */
export function useT() {
  const lang = useLang()
  return (pair: Pair): string => pair[lang]
}

/** 扁平词典：独立文案 */
export const strings = {
  'notfound.kicker': { zh: '404 · 页面没有找到', en: '404 · Page not found' },
  'notfound.title': { zh: '页面没有找到', en: 'Page not found' },
  'notfound.desc': {
    zh: '这个地址不存在，或者页面已经移动。',
    en: 'This address does not exist, or the page has moved.',
  },
  'notfound.back': { zh: '返回首页', en: 'Back to home' },

  'home.skip': { zh: '跳到主要内容', en: 'Skip to main content' },

  'nav.aria.main': { zh: '主导航', en: 'Main navigation' },
  'nav.aria.mobile': { zh: '菜单导航', en: 'Menu navigation' },
  'nav.toggleTheme': { zh: '切换深浅色模式', en: 'Toggle dark / light mode' },
  'nav.menu': { zh: '菜单', en: 'Menu' },

  'copy.aria': { zh: '复制命令', en: 'Copy command' },
  'copy.aria.number': { zh: '复制群号', en: 'Copy group number' },
  'copy.done': { zh: '已复制', en: 'Copied' },   // 对勾现在是图标，不必再进播报文本
  'commands.chipHint': { zh: '点击复制', en: 'Click to copy' },

  'hero.desc': {
    zh: '像素鲸鱼顶栏、实时工作状态行、思考流式展开、双击 Esc 时间回溯、蓝白上下文进度条 + TPS 仪表。零核心改动，纯插件挂载 —— 装上即用，卸了不留补丁。',
    en: 'Pixel-whale top bar, live status line, streaming thinking, terminal image previews (Sixel / Kitty), double-tap Esc time travel, and a blue-white context progress bar with a TPS gauge. Zero core changes, pure plugin mounting — install and go, uninstall with no residue.',
  },
  'hero.aliases': {
    zh: '项目名写作 dsh-TUI；命令与包名使用 dsh-tui，域名与常用简称是 DSHTUI。它运行在 DeepSeek Harness（简称 DSH）之上。',
    en: 'The project name is dsh-TUI; the command and package use dsh-tui, while DSHTUI is the domain-friendly alias. It runs on DeepSeek Harness, abbreviated DSH.',
  },
  'hero.cta.start': { zh: '快速开始', en: 'Get started' },
  'hero.cta.bundle': { zh: '下载整合包', en: 'Download bundle' },
  'hero.cta.showcase': { zh: '看看界面', en: 'See the interface' },
  'hero.whaleAlt': { zh: 'dsh-TUI 像素鲸鱼娘', en: 'dsh-TUI pixel whale girl' },
  'hero.demoNote': {
    zh: '↑ 模拟演示 · 配色跟随主题切换（对应 TUI 的 OSC 11 自动检测）',
    en: "↑ Simulated demo · colors follow the theme (mirrors the TUI's OSC 11 auto-detection)",
  },

  'features.title': { zh: '核心能力', en: 'Core capabilities' },
  'features.desc': {
    zh: 'dsh-TUI 把 Claude Code 的终端体验完整移植到 DSH 插件体系，并为长会话做了性能设计。',
    en: 'dsh-TUI brings the complete Claude Code terminal experience to the DSH plugin system, with performance engineering for long sessions.',
  },

  'showcase.title': { zh: '界面预览', en: 'Interface preview' },
  'showcase.desc': {
    zh: '来自实机终端的界面渲染，随页面浅色 / 深色与中英文模式实时切换。Gentle Mist Blue 雾蓝与樱族主题并存，启动时通过 OSC 11 自动匹配终端背景。',
    en: 'Real terminal renders that follow the page light / dark theme and language in real time. Gentle Mist Blue and Sakura themes side by side, with OSC 11 auto-matching your terminal background on launch.',
  },
  'showcase.zoom': { zh: '查看大图', en: 'Inspect full size' },
  'showcase.close': { zh: '关闭预览', en: 'Close preview' },
  'showcase.mode.light': { zh: '浅色渲染', en: 'Light render' },
  'showcase.mode.dark': { zh: '深色渲染', en: 'Dark render' },
  'showcase.featured.title': {
    zh: '被 DeepSeek Harness 官方公众号收录',
    en: 'Featured by the DeepSeek Harness official account',
  },
  'showcase.featured.desc': {
    zh: '在 DeepSeek Harness 官方公众号推文中，dsh-TUI 作为「内测用户精选插件」展示 —— 那只像素鲸鱼出现在了官方海报的 C 位。',
    en: 'In a DeepSeek Harness official WeChat post, dsh-TUI was showcased as a beta user pick — the pixel whale took center stage on the official poster.',
  },
  'showcase.featured.alt': {
    zh: 'DeepSeek Harness 官方公众号推文收录 dsh-TUI',
    en: 'DeepSeek Harness official WeChat post featuring dsh-TUI',
  },

  'install.title': { zh: 'npm 一条命令安装', en: 'One-command npm install' },
  'install.desc': {
    zh: '前置条件：当前 DSH 0.3.x 需 Node.js ^24.22.3 或 ≥26.13.1、pnpm 10+、可用的终端 TTY；启动后可通过 /auth、/provider 登录或配置 DEEPSEEK_API_KEY。dsh CLI 由下面第一步一并装好，更新时输入 /update 即可一键对齐整套版本并无缝恢复会话。',
    en: 'Prerequisites: current DSH 0.3.x requires Node.js ^24.22.3 or >=26.13.1, pnpm 10+, and a working terminal TTY; sign in via /auth or /provider after launch, or set DEEPSEEK_API_KEY. Step one installs the dsh CLI together — type /update anytime to align the full stack and resume seamlessly.',
  },
  'install.alt.label': { zh: '备选 —— 手工加入 dsh 配置档', en: 'Alternative — add to a dsh profile manually' },
  'install.alt.or': { zh: '或', en: 'or' },
  'install.alt.vscode': { zh: 'VS Code 扩展', en: 'VS Code extension' },

  'bundle.title': { zh: '整合包安装（新手推荐）', en: 'Installer bundle (recommended for beginners)' },
  'bundle.desc': {
    zh: '不想敲命令？下载整合包，解压后双击 install.bat（macOS / Linux 运行 sh install.sh），脚本会自动装好 Node、pnpm、dsh CLI 与 dsh-TUI；Windows x64 也可在 GitHub Releases 直接下载全离线安装器 dsh-tui-setup-win-x64.exe。',
    en: 'Prefer not to type commands? Download the bundle, extract it, and double-click install.bat (or run sh install.sh on macOS / Linux) to install Node, pnpm, the dsh CLI, and dsh-TUI automatically. Windows x64 users can also grab the offline installer dsh-tui-setup-win-x64.exe from GitHub Releases.',
  },
  'bundle.download': { zh: '下载整合包', en: 'Download bundle' },
  'bundle.mirror': { zh: 'GitHub 镜像', en: 'GitHub mirror' },
  'bundle.step1': { zh: '下载整合包', en: 'Download the bundle' },
  'bundle.step2': { zh: '解压到任意目录', en: 'Extract it anywhere' },
  'bundle.step3': { zh: '双击 install.bat / 运行 sh install.sh', en: 'Double-click install.bat / run sh install.sh' },
  'bundle.note': {
    zh: '国内直连下载 · 自动切换 npm 镜像 · 无需手动安装 Node',
    en: 'Direct download · auto-switches npm mirror · no manual Node setup',
  },

  'shortcuts.title': { zh: '快捷键，全在指尖', en: 'Shortcuts, all at your fingertips' },
  'shortcuts.desc': {
    zh: 'macOS 上 Ctrl+<键> 同时可用 ⌘<键>（需终端支持扩展键盘协议：iTerm2 / kitty / WezTerm / ghostty / tmux）；仅 Ctrl+C / Ctrl+D 保持 Ctrl 不变。',
    en: 'On macOS, Ctrl+<key> also works as ⌘<key> (requires terminal support for the extended keyboard protocol: iTerm2 / kitty / WezTerm / ghostty / tmux); only Ctrl+C / Ctrl+D stay on Ctrl.',
  },
  'shortcuts.note': {
    zh: '复制后自动取消选区，并弹出「已复制 N 个字符」提示；拖拽中按 Esc 取消选区不复制。',
    en: 'After copying, the selection clears automatically and a "Copied N characters" toast appears; press Esc mid-drag to cancel the selection without copying.',
  },

  'commands.title': { zh: 'Claude Code 指令全集复刻', en: 'The complete Claude Code command set, replicated' },
  'commands.desc': {
    zh: '所有本地命令均走 DSH 官方链路。/plan、/goal 来自 DSH 命令注册表插件，随插件自动并入 / 菜单。',
    en: 'All local commands go through official DSH pipelines. /plan and /goal come from the DSH command-registry plugin and merge into the / menu automatically.',
  },

  'arch.title': { zh: '零核心改动，纯插件挂载', en: 'Zero core changes, pure plugin mounting' },
  'arch.desc': {
    zh: 'TUI 只负责交互与呈现。会话日志是对话真源，模型调用、工具执行、fork/resume、compaction 与持久化继续由 DSH 服务拥有。',
    en: 'The TUI owns only interaction and presentation. The session log is the source of truth; model calls, tool execution, fork/resume, compaction, and persistence remain owned by DSH services.',
  },
  'arch.pipeNote': {
    zh: '高亮处即 dsh-TUI 的挂载点：Cordis patch 层叠在 dsh-base 之上，卸载后不留核心补丁。',
    en: 'The highlight marks the dsh-TUI mount point: the Cordis patch layers on top of dsh-base and leaves no core patch behind when removed.',
  },

  'changelog.title': { zh: '更新动态', en: "What's new" },
  'changelog.desc': {
    zh: '同步自仓库 Release Notes 与 npm 发布记录，目前已更新至 v0.21.3（适配 DSH 0.3.0-rc.2）。',
    en: 'Synced with repository Release Notes and npm publishes, up to date through v0.21.3 (DSH 0.3.0-rc.2).',
  },
  'changelog.more': { zh: '全部发布记录', en: 'All releases' },
  'changelog.expand': { zh: '展开更早 {n} 个版本', en: 'Show {n} earlier releases' },
  'changelog.collapse': { zh: '收起历史版本', en: 'Collapse older releases' },

  'guides.title': { zh: '深入了解 dsh-TUI', en: 'Dive deeper into dsh-TUI' },
  'guides.desc': {
    zh: '按主题阅读安装、功能、命令、快捷键与架构说明。',
    en: 'Read by topic: installation, features, commands, shortcuts, and architecture.',
  },
  'guides.more': { zh: '查看指南', en: 'Read guide' },

  'faq.title': { zh: '常见问题', en: 'Frequently asked questions' },
  'faq.desc': {
    zh: '关于 dsh-TUI 的定位、安装、平台支持与插件边界。',
    en: 'Positioning, installation, platform support, and plugin boundaries of dsh-TUI.',
  },

  'footer.cta.title': { zh: '探索未至之境', en: 'Explore the unexplored' },   // terminal.tagline 保持标题式：那是逐字复刻产品自身的输出
  'footer.cta.sub': {
    zh: '一条命令，把鲸鱼放进你的终端。',
    en: 'One command puts a whale in your terminal.',
  },
  'footer.brand': {
    zh: 'DeepSeek Harness 的 Claude Code 风格终端界面插件。献给偏爱 CLI 的各位极客。',
    en: 'A Claude Code-style terminal interface plugin for DeepSeek Harness. For CLI-loving geeks everywhere.',
  },
  'community.title': { zh: '加入社区', en: 'Join the community' },
  'community.desc': {
    zh: 'dsh-TUI 插件交流群同时开在 QQ 和微信。安装、配置、终端兼容性的问题都可以直接问，也欢迎来提需求。',
    en: 'The dsh-TUI plugin community runs on both QQ and WeChat. Ask about installation, configuration, and terminal compatibility, or bring a feature request.',
  },
  // 卡片上原本四行里有三行不带区分信息：群名两张卡完全相同，
  // 「扫码加入…」在同屏说了三次（section 描述里已有一次）。只留下真正区分两者的。
  'footer.community.qq': { zh: 'QQ 群', en: 'QQ group' },
  'footer.community.wechat': { zh: '微信群', en: 'WeChat group' },
  'community.qqNumberLabel': { zh: '群号', en: 'Group no.' },
  'community.qqNumber': { zh: '572549239', en: '572549239' },
  'community.wechatNote': { zh: '微信扫码直接入群', en: 'Scan with WeChat to join' },
  'footer.community.qqAlt': { zh: 'QQ 群二维码', en: 'QQ group QR code' },
  'footer.community.wechatAlt': { zh: '微信群二维码', en: 'WeChat group QR code' },
  'footer.community.qrPending': { zh: '二维码加载失败，请刷新页面', en: 'QR code failed to load — refresh the page' },

  'terminal.tagline': { zh: '探索未至之境！', en: 'Explore the Unexplored!' },
  'terminal.busy': {
    zh: '执行中 · 0 工具 · 想{s}s 干0s · 🔥 9.1k',
    en: 'running · 0 tools · thought {s}s worked 0s · 🔥 9.1k',
  },
  'terminal.idle': {
    zh: '没报错 · 0 工具 · 想{s}s 干0s · 🔥 9.1k',
    en: 'no errors · 0 tools · thought {s}s worked 0s · 🔥 9.1k',
  },
  'terminal.line1': {
    zh: '你好！👋 我是你的编码助手。有什么想做的吗？比如：',
    en: "Hi! 👋 I'm your coding assistant. What can I do for you? For example:",
  },
  'terminal.line2': {
    zh: '- 写代码 / 修 bug / 重构项目',
    en: '- Write code / fix bugs / refactor projects',
  },
  'terminal.line3': {
    zh: '- 查资料、做调研、写文档',
    en: '- Research, dig into topics, write docs',
  },
  'terminal.line4': {
    zh: '- 搭个新项目或小实验',
    en: '- Spin up a new project or a quick experiment',
  },
  'terminal.line5': { zh: '直接说需求就行。', en: 'Just say what you need.' },
} satisfies Record<string, Pair>

export type StringKey = keyof typeof strings

/* ---------------- 结构化数据（数组类文案） ---------------- */

/** 顶栏主导航：只保留首屏漏斗上的页内锚点。
 *  快捷键 / 命令 / 架构 / 常见问题 各自有 Guides 区块的专页与页脚文档链接兜底，
 *  放进顶栏只会把它压成一份目录。 */
export const NAV_LINKS: { href: string; label: Pair }[] = [
  { href: '#features', label: { zh: '特性', en: 'Features' } },
  { href: '#showcase', label: { zh: '预览', en: 'Showcase' } },
  { href: '#install', label: { zh: '安装', en: 'Install' } },
  { href: '#guides', label: { zh: '指南', en: 'Guides' } },
]

/** 站外目的地，和页内锚点分组渲染，不共用同一节奏。
 *  wideOnly：这些语言下桌面导航只在 xl 起显示（英文文案更长，lg 档放不下）；移动菜单不受影响。 */
export const NAV_SECONDARY: { href: string | Pair; label: Pair; external?: boolean; wideOnly?: Lang[] }[] = [
  { href: { zh: '/plugins/', en: '/en/plugins/' }, label: { zh: '插件市场', en: 'Plugins' } },
  { href: { zh: '/pets/', en: '/en/pets/' }, label: { zh: '桌宠', en: 'Desk pets' }, wideOnly: ['en'] },
  { href: 'https://tui-join.chimneys.ai/', label: { zh: '加入生态', en: 'Join the ecosystem' }, external: true },
]

/** 首屏徽章。原本四条（npm / license / status / 收录）在页面别处都各有一份：
 *  包名就在下方安装命令里、license 在页脚、status 是顶栏 logo 旁的 chip、
 *  收录 在 Showcase 区块。只保留唯一承载可信度的那条，其余是重复噪音。 */
export const HERO_BADGES: { k: Pair; v: Pair }[] = [
  { k: { zh: '收录', en: 'featured' }, v: { zh: 'DSH 官方公众号', en: 'DSH Official WeChat' } },
  { k: { zh: 'Trending', en: 'Trending' }, v: { zh: 'GitHub 日榜 #7', en: 'GitHub daily #7' } },
]

export interface FeatureCellData {
  title: Pair
  desc: Pair
  tags: Pair[]
  span: string
  meter?: boolean
}

export const FEATURE_CELLS: FeatureCellData[] = [
  {
    title: { zh: '终端原生交互', en: 'Terminal-native interaction' },
    desc: {
      zh: '流式 Markdown、终端图片预览（Sixel / Kitty，内嵌缩略图与大图图库）、结构化工具卡、命令与文件补全、@ 文件引用（支持 #L12-14 行区间，发送时自动附加文件内容）、历史搜索、消息选择，inline / alternate-screen 两种渲染模式，/lang 中英界面一键切换。',
      en: 'Streamed Markdown, terminal image previews (Sixel / Kitty with inline thumbnails and a full gallery), structured tool cards, command and file completion, @ file references (with #L12-14 line ranges, contents attached automatically on send), history search, message selection, inline / alternate-screen rendering modes, and one-tap Chinese / English switching via /lang.',
    },
    tags: [
      { zh: '流式 Markdown', en: 'Streamed Markdown' },
      { zh: '图片预览', en: 'Image previews' },
      { zh: '@ 文件引用', en: '@ file refs' },
      { zh: '历史搜索', en: 'History search' },
      { zh: '中英双语', en: 'CN / EN bilingual' },
    ],
    span: 'md:col-span-3',
  },
  {
    title: { zh: '可观察的 Agent 状态', en: 'Observable agent status' },
    desc: {
      zh: '实时工作状态行、上下文分段进度、TPS 仪表、缓存命中率、推理等级、输入/输出 token 与 Git/会话信息 —— Agent 在做什么，一眼可见。',
      en: 'Live status line, segmented context progress, TPS gauge, cache hit rate, reasoning level, input / output tokens, and Git / session info — what the agent is doing, visible at a glance.',
    },
    tags: [
      { zh: '上下文进度条', en: 'Context progress' },
      { zh: 'TPS 仪表', en: 'TPS gauge' },
      { zh: '缓存命中率', en: 'Cache hit rate' },
    ],
    span: 'md:col-span-3',
    meter: true,
  },
  {
    title: { zh: '完整会话工作流', en: 'Complete session workflow' },
    desc: {
      zh: '/resume 恢复、/new 新会话、/compact 压缩、/export 导出、/btw 侧问、模型切换，以及双击 Esc 发起的会话 rewind / fork 时间回溯。',
      en: '/resume to restore, /new for a fresh session, /compact to compress, /export to export, /btw for side questions, model switching, and session rewind / fork time travel via double-tap Esc.',
    },
    tags: [
      { zh: '/resume', en: '/resume' },
      { zh: '/compact', en: '/compact' },
      { zh: '双击 Esc 回溯', en: 'Double-tap Esc rewind' },
    ],
    span: 'md:col-span-2',
  },
  {
    title: { zh: 'DSH 官方能力接入', en: 'Official DSH capabilities' },
    desc: {
      zh: 'Agent preset、Skills、MCP、Goals、Todos、子代理、ask_user_question 问卷，全部通过现有服务或注册表连接，不重复造轮子。',
      en: 'Agent presets, Skills, MCP, Goals, Todos, sub-agents, and ask_user_question questionnaires — all connected through existing services or registries, no wheels reinvented.',
    },
    tags: [
      { zh: 'Agent preset', en: 'Agent preset' },
      { zh: 'MCP', en: 'MCP' },
      { zh: '子代理', en: 'Sub-agents' },
    ],
    span: 'md:col-span-2',
  },
  {
    title: { zh: '为长会话设计', en: 'Built for long sessions' },
    desc: {
      zh: '事件驱动投影、差分终端输出、消息虚拟化、回放合并与有界缓存 —— 每帧成本从 O(全会话) 降到 O(可视窗口)，渲染与内存不随会话膨胀。',
      en: 'Event-driven projection, differential terminal output, message virtualization, replay merging, and bounded caches — per-frame cost drops from O(entire session) to O(visible window); rendering and memory stop growing with the session.',
    },
    tags: [
      { zh: '布局级虚拟化', en: 'Layout-level virtualization' },
      { zh: '差分渲染', en: 'Differential rendering' },
      { zh: '有界缓存', en: 'Bounded caches' },
    ],
    span: 'md:col-span-2',
  },
]

export interface ShowcaseShot {
  id: string
  fileBase: 'f-workspace' | 'f-kernels' | 'f-themes' | 'hero'
  width: number
  height: number
  tab: Pair
  title: Pair
  desc: Pair
  alt: Pair
}

export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  {
    id: 'workspace',
    fileBase: 'f-workspace',
    width: 2400,
    height: 1560,
    tab: { zh: '分屏工作台', en: 'Workspace' },
    title: { zh: '分屏工作台、分栏 Diff 与 Agent Teams', en: 'Split workspace, side-by-side Diff & Agent Teams' },
    desc: {
      zh: '流式思考、双栏代码对比、Ctrl+B 可调宽侧栏（9 个内置面板与任务时间线）、分段上下文进度条与实时 TPS 仪表，全部原生渲染在终端里。',
      en: 'Streaming thinking, side-by-side diffs, resizable Ctrl+B sidebars (9 built-in panels plus task timeline), segmented context bar, and live TPS gauge — all rendered natively in the terminal.',
    },
    alt: {
      zh: 'dsh-TUI 实机渲染分屏工作台：像素鲸鱼顶栏、流式思考、分栏 Diff、Agent Team 侧栏与底部状态栏',
      en: 'dsh-TUI split workspace render: pixel whale header, streaming thinking, split diff, Agent Team sidebar, and status bar',
    },
  },
  {
    id: 'kernels',
    fileBase: 'f-kernels',
    width: 2400,
    height: 1800,
    tab: { zh: '三大内核', en: 'Multi-kernel' },
    title: { zh: '一套终端界面，连接多种编程内核', en: 'One terminal interface, multiple coding kernels' },
    desc: {
      zh: '/kernel 随时切换 DSH、Claude 与 Codex（及 ACP Agent），自带雾蓝、陶土橙、薰衣草紫专属主题与像素陪伴；dsh-tui migrate 无损导入历史会话。',
      en: 'Switch between DSH, Claude, and Codex (plus ACP agents) anytime via /kernel — each with its own brand theme and pixel companion; import history read-only with dsh-tui migrate.',
    },
    alt: {
      zh: 'dsh-TUI 三大内核实机渲染：DeepSeek 雾蓝、Claude 陶土橙、Codex 薰衣草紫与启动落地页',
      en: 'dsh-TUI multi-kernel render: DeepSeek Mist Blue, Claude Terracotta, Codex Lavender, and launchpad',
    },
  },
  {
    id: 'themes',
    fileBase: 'f-themes',
    width: 2400,
    height: 1600,
    tab: { zh: '两族主题', en: 'Themes' },
    title: { zh: '两族六套主题：雾蓝与樱', en: 'Two theme families, six palettes: Mist & Sakura' },
    desc: {
      zh: '/theme 打开带实时预览的选择器。雾蓝与樱族各有浅色、深色和 16 色 ANSI 回退，auto 自动跟随终端背景，也支持 ~/.dsh-tui/themes/ 自定义 JSON。',
      en: '/theme opens a live-preview picker. Both Mist Blue and Sakura ship light, dark, and 16-color ANSI fallbacks, auto-matching your terminal or loading custom JSON from ~/.dsh-tui/themes/.',
    },
    alt: {
      zh: 'dsh-TUI 樱族主题实机渲染：后方为 pink-day 浅色、前方为 pink-night 深色',
      en: 'dsh-TUI Sakura theme render: pink-day light in back, pink-night dark in front',
    },
  },
  {
    id: 'overview',
    fileBase: 'hero',
    width: 2400,
    height: 1260,
    tab: { zh: '全景总览', en: 'Overview' },
    title: { zh: '浅色分屏与深色启动页同框呈现', en: 'Light split workspace & dark launchpad at a glance' },
    desc: {
      zh: '零核心改动、纯插件挂载在 DeepSeek Harness 之上，装上即用，卸了不留补丁；Windows / macOS / Linux 一致体验。',
      en: 'Zero core edits, pure plugin mounting on top of DeepSeek Harness — install and go, uninstall cleanly across Windows, macOS, and Linux.',
    },
    alt: {
      zh: 'dsh-TUI 全景总览渲染：浅色分屏工作台与深色启动页',
      en: 'dsh-TUI overview render showing light split workspace and dark launchpad',
    },
  },
]

export const INSTALL_STEPS: { no: string; title: Pair; cmd: string; note: Pair }[] = [
  {
    no: '1',
    title: { zh: '全局安装 CLI + 插件', en: 'Install CLI + plugin globally' },
    cmd: 'npm install -g @deepseek-ai/dsh @deepseek-harness-tui/dsh-tui',
    note: { zh: '插件自带 dsh-tui 直达命令。', en: 'The package ships the dsh-tui shortcut command.' },
  },
  {
    no: '2',
    title: { zh: '启动', en: 'Launch' },
    cmd: 'dsh-tui',
    note: { zh: '首次运行自动初始化 dsh-tui profile（需 pnpm 10+）。', en: 'First run auto-initializes the dsh-tui profile (requires pnpm 10+).' },
  },
  {
    no: '3',
    title: { zh: '恢复上次会话', en: 'Resume the last session' },
    cmd: 'dsh-tui --resume',
    note: { zh: 'Windows 也可用仓库里的 dsh-tui.cmd，效果等价。', en: 'On Windows, the dsh-tui.cmd in the repo works exactly the same.' },
  },
]

export const SHORTCUT_KEYS: { keys: string[]; times?: number; desc: Pair; hi?: boolean }[] = [
  { keys: ['Enter'], desc: { zh: '发送（Shift+Enter 换行）；命令菜单打开时执行选中项', en: 'Send (Shift+Enter for a newline); runs the selected item when the command menu is open' } },
  { keys: ['Ctrl+C'], desc: { zh: '中断当前回合；空闲时连按两次退出', en: 'Interrupt the current turn; press twice while idle to quit' } },
  { keys: ['Esc'], times: 2, desc: { zh: '空输入双击 = 时间回溯（rewind / fork）', en: 'Double-tap on empty input = time travel (rewind / fork)' }, hi: true },
  { keys: ['Ctrl+O'], desc: { zh: '展开 / 收起详情：思考全文、工具参数与输出', en: 'Expand / collapse details: full thinking, tool params and output' } },
  { keys: ['Ctrl+A'], desc: { zh: '代理 / 团队仪表盘（团队模式下查看成员、任务板）', en: 'Agents / team dashboard (members and task board in team mode)' } },
  { keys: ['Ctrl+B'], desc: { zh: '侧栏分栏（面板、轨迹、工作目录）', en: 'Side panel (panels, trajectory, working directory)' } },
  { keys: ['Ctrl+T'], desc: { zh: '轨迹 / Trace 查看器', en: 'Trace viewer' } },
  { keys: ['Ctrl+Shift+E'], desc: { zh: '全屏草稿编辑器（行号 + 滚轮）', en: 'Fullscreen draft editor (line numbers + wheel)' } },
  { keys: ['Ctrl+R'], desc: { zh: '历史消息搜索', en: 'Search message history' } },
  { keys: ['/'], desc: { zh: '会话内全文搜索，n / N 跳转', en: 'Full-text search within the session, n / N to jump between matches' } },
  { keys: ['Tab'], desc: { zh: '命令 / @ 文件补全，目录可继续深入', en: 'Command / @ file completion; directories can be drilled into' } },
  { keys: ['Ctrl+V'], desc: { zh: '粘贴文本；Explorer 复制的文件 / 图片 → 插入文件路径', en: 'Paste text; files / images copied in Explorer insert as file paths' } },
  { keys: ['?'], desc: { zh: '快捷键菜单', en: 'Shortcut menu' } },
  { keys: ['Shift+↑'], desc: { zh: '消息选择模式，Enter 展开单条', en: 'Message selection mode; Enter expands a single message' } },
]

export const SHORTCUT_MOUSE: { k: Pair; v: Pair }[] = [
  { k: { zh: '拖拽选择', en: 'Drag selection' }, v: { zh: '应用内文本选区，松开即复制（OSC 52 + 原生兜底）', en: 'In-app text selection; release to copy (OSC 52 + native fallback)' } },
  { k: { zh: '双击 / 三击', en: 'Double / triple click' }, v: { zh: '选词 / 选行，同样即选即复制', en: 'Select word / line — copied on select as well' } },
  { k: { zh: '滚轮', en: 'Wheel' }, v: { zh: '滚动消息列表（fullscreen 模式）', en: 'Scroll the message list (fullscreen mode)' } },
]

export const COMMAND_GROUPS: { name: Pair; en: string; cmds: string[] }[] = [
  { name: { zh: '会话', en: 'Session' }, en: 'session', cmds: ['/new', '/resume', '/rename', '/clear', '/compact', '/export', '/trace', '/agentview', '/recap', '/btw', '/kernel', '/channel', '/dsh', '/claude', '/codex', '/team'] },
  { name: { zh: '状态', en: 'Status' }, en: 'status', cmds: ['/status', '/cost', '/doctor', '/config', '/init', '/balance', '/jobs'] },
  { name: { zh: '模型', en: 'Model' }, en: 'model', cmds: ['/model', '/thinking', '/tokens', '/theme', '/lang', '/provider'] },
  { name: { zh: '账号 / 策略', en: 'Account / Policy' }, en: 'account', cmds: ['/login', '/logout', '/permissions', '/permission', '/add-dir', '/hooks', '/mcp', '/memory'] },
  { name: { zh: '技能', en: 'Skills' }, en: 'skills', cmds: ['/skills', '/dsh-tui-guide', '/audit', '/bug', '/review', '/practice', '/pr_comments', '/release-notes', '/vuln-check'] },
  { name: { zh: '其它', en: 'Misc' }, en: 'misc', cmds: ['/agents', '/plugin', '/update', '/settings', '/restart', '/reload', '/color', '/vim', '/terminal-setup', '/connect', '/help', '/exit'] },
  { name: { zh: '注册表', en: 'Registry' }, en: 'registry', cmds: ['/plan', '/goal'] },
]

/** 更新动态条目。事实来源：仓库 git 提交记录 + npm 发布时间（详见调研记录），
 *  日期为 npm UTC 发布日。 */
export const CHANGELOG_ENTRIES: { version: string; date: string; title: Pair; desc: Pair }[] = [
  {
    version: 'v0.21.3',
    date: '2026-12-15',
    title: { zh: '适配 DSH 0.3.0-rc.2、防空会话落盘与动态模型徽章', en: 'DSH 0.3.0-rc.2, deferred empty-session writes & dynamic model badges' },
    desc: {
      zh: '主验证内核推进到 DSH 0.3.0-rc.2（继续兼容 0.3.0-rc.1 与 0.2.2-rc.5 线）；启动、/new 与空闲策略切换不再落盘无对话的空壳 JSONL；/model 改为读取宿主动态 badge（显示最新 1214 而非写死旧标记）；完善 dsh-tui update --help 参数校验与 /copy N 用法提示，在线安装器与文档的 Node 门槛同步至 ^24.22.3 || >=26.13.1。',
      en: 'Advances primary verification to DSH 0.3.0-rc.2 (keeping 0.3.0-rc.1 and 0.2.2-rc.5 compatible); defers JSONL persistence on launch, /new, and idle policy switches until first user input; /model now reads host-reported LlmModelInfo.badge dynamically; tightens dsh-tui update argument handling and /copy N hints, syncing installer Node requirements to ^24.22.3 || >=26.13.1.',
    },
  },
  {
    version: 'v0.21.2',
    date: '2026-12-13',
    title: { zh: '/update 补丁自愈、/copy [N] 与彩色半块字符缩略图', en: '/update patch sync fix, /copy [N] & half-block image thumbnails' },
    desc: {
      zh: '修复 npm 全局布局下 /update 漏同步 cordis.patch.yml 导致 0.3.0-rc.1 无法启动的根因并加入自愈；新增 /copy [N] 复制第 N 条回复、无 Kitty/Sixel 图形协议终端下的彩色半块字符缩略图、apply_patch 卡片点名文件、技能命令携带粘贴图片，以及 tmux 中的显式 Sixel 图片预览。',
      en: 'Fixes npm global /update missing cordis.patch.yml sync on DSH 0.3.0-rc.1 with automatic self-healing; adds /copy [N], colored half-block image thumbnails for terminals without Kitty/Sixel, file-named apply_patch cards, pasted image attachments on skill commands, and explicit Sixel previews inside tmux.',
    },
  },
  {
    version: 'v0.21.1',
    date: '2026-12-13',
    title: { zh: '适配 DSH 0.3.0-rc.1 与离线安装器精准配对', en: 'DSH 0.3.0-rc.1 support & matched offline installer runtime' },
    desc: {
      zh: '主验证内核从 0.3.0-alpha.1 推进到 0.3.0 首个候选版本 0.3.0-rc.1；Windows 离线安装器改为仅捆绑随附 Node 可启动的引擎、并只复用能运行该引擎的系统 Node，避免跨线错配。',
      en: 'Advances the primary verified kernel from 0.3.0-alpha.1 to DSH 0.3.0-rc.1; the Windows offline installer now bundles only an engine runnable by its packaged Node and only reuses compatible system Node runtimes.',
    },
  },
  {
    version: 'v0.21.0',
    date: '2026-12-12',
    title: { zh: 'DSH 0.3.0 线、任务时间线侧栏、插件侧栏与启动提速', en: 'DSH 0.3.0 line, timeline & plugin sidebars & faster startup' },
    desc: {
      zh: '主验证内核推进到 DSH 0.3.0-alpha.1（/update 按当前 Node 自动选最高可运行引擎）；为 0.3.0 可选 timeline 插件加入任务时间线侧栏，大幅缩短启动耗时；新增插件管理侧栏、present 内嵌图片预览、VS Code 通知跳回与「本次 / 累计」缓存命中率，并集中修复长会话内存与恢复体验。',
      en: 'Moves primary support to DSH 0.3.0-alpha.1 (with Node-aware /update engine selection); adds a task timeline sidebar for the optional 0.3.0 timeline plugin and cuts startup latency; introduces a plugin manager sidebar, inline image previews in present cards, VS Code click-to-jump notifications, and session/cumulative cache hit rates.',
    },
  },
  {
    version: 'v0.20.2',
    date: '2026-11-19',
    title: { zh: 'present 交付卡、POSIX 原地重启与 DSH 0.2.2-rc.5', en: 'present delivery cards, POSIX in-place restart & DSH 0.2.2-rc.5' },
    desc: {
      zh: '适配 DSH 0.2.2-rc.5；为 present 工具新增专用交付卡，/restart 与 /update 在 POSIX 终端上原地 exec 替换进程；修复 Windows /update 引擎解析、全屏跨页选区复制、@ 模糊补全缓存与 Linux 桌面处理器问题。',
      en: 'Adds DSH 0.2.2-rc.5 support, dedicated delivery cards for the present tool, and POSIX in-place exec for /restart and /update; fixes Windows /update resolution, cross-page fullscreen selection copy, @ fuzzy completion caching, and Linux desktop handlers.',
    },
  },
  {
    version: 'v0.20.1',
    date: '2026-11-14',
    title: { zh: '插件 @ 补全注入与 DSH 0.2.2-rc.3', en: 'Plugin @ completion items & DSH 0.2.2-rc.3' },
    desc: {
      zh: '适配 DSH 0.2.2-rc.3；开放插件向输入框 @ 补全列表注入自定义条目；修复全新 profile 迁移找不到宿主框架包、Claude 内核在 SDK 未就绪时误报未安装，以及更新/退出时子进程 stderr 尾部的崩溃。',
      en: 'Supports DSH 0.2.2-rc.3 and lets plugins contribute rows to the input @ completion menu; fixes migration on fresh profiles, false "not installed" Claude SDK errors, and stderr-tail crashes on update or exit.',
    },
  },
  {
    version: 'v0.20.0',
    date: '2026-11-13',
    title: { zh: '全流程系统通知、git hunk Diff 与 DSH 0.2.2-rc.2', en: 'Approval/plan OS notifications, git-hunk diffs & DSH 0.2.2-rc.2' },
    desc: {
      zh: '适配 DSH 0.2.2-rc.2；把系统通知扩展到等待授权、等待提问与计划评审；单栏 Edit/Write diff 改按 git hunk 呈现更清晰，并修复窄终端重绘、局部压缩摘要与账号通知生命周期问题。',
      en: 'Supports DSH 0.2.2-rc.2; extends OS notifications to permission approvals, questions, and plan reviews; renders single-column Edit/Write diffs as clean git hunks alongside narrow-terminal redraw and summary fixes.',
    },
  },
  {
    version: 'v0.19.0',
    date: '2026-11-06',
    title: { zh: '一次 /update 对齐整套版本与 DSH 0.2.2-rc.1', en: 'Unified /update across TUI, engine & launcher + DSH 0.2.2-rc.1' },
    desc: {
      zh: '适配 DSH 0.2.2-rc.1；一次 /update 即可同步对齐 TUI、全局 dsh 引擎与全局启动器；集中修复会话恢复、/btw 输入、子代理失败提示与 Codex 后端命令输出等一批问题。',
      en: 'Supports DSH 0.2.2-rc.1; a single /update now aligns the TUI, global dsh engine, and global launcher together, alongside fixes for session resume, /btw input, sub-agent failure notices, and Codex command output.',
    },
  },
  {
    version: 'v0.18.0',
    date: '2026-11-01',
    title: { zh: '首次引导登录、Git Worktree 与插件授权生命周期', en: 'Onboarding auth/keys, Git worktrees & plugin grant lifecycle' },
    desc: {
      zh: '适配 DSH 0.2.1-rc.5（兼容 rc.4）；首次启动引导支持直接登录订阅账号或配置模型 API Key；接入官方 Git 工作树（create_worktree）实验包，并让插件权限随安装、启用、关闭与卸载自动授予和撤销。',
      en: 'Supports DSH 0.2.1-rc.5 (rc.4 compatible); onboarding now lets you sign in or add an API key directly; integrates the official Git worktree experimental package and ties plugin permission grants to install, enable, disable, and uninstall.',
    },
  },
  {
    version: 'v0.17.0',
    date: '2026-10-24',
    title: { zh: '独立无界面 CLI（dst）、Windows 离线安装器与 /settings 分页', en: 'Headless CLI (dst), Windows offline installer & tabbed /settings' },
    desc: {
      zh: '适配 DSH 0.2.1-rc.3；新增无界面脚本入口 dst（dst run / -p / dst cli）、免管理员 Windows 离线安装程序 dsh-tui-setup-win-x64.exe、/settings 常规/插件分页、插件底栏字段自定义排序，并让状态栏与补全实时跟随会话工作目录。',
      en: 'Supports DSH 0.2.1-rc.3; introduces the standalone headless CLI (dst), admin-free Windows offline installer (dsh-tui-setup-win-x64.exe), tabbed /settings, customizable plugin status-bar field ordering, and live working-directory tracking.',
    },
  },
  {
    version: 'v0.16.1',
    date: '2026-10-17',
    title: { zh: '独立入口启动回归修复与更新瘦身', en: 'Standalone-entry startup regression fix & leaner updates' },
    desc: {
      zh: '修复 0.16.0 在装了第三方 bundle 的 profile 上独立入口启动失败：根守卫的延迟顺序恢复，DSH 基础行可以正常注册根能力；更新时只保留当前平台的 Claude Agent SDK 包，不再把其他平台的约 1.6GB 包拉进 profile。',
      en: 'Fixes the standalone entry failing to start on a 0.16.0 profile with a third-party bundle by restoring the root-guard deferral order, so DSH base rows can use their root capabilities again; updates now keep only the current platform\'s Claude Agent SDK bundle instead of pulling ~1.6 GB of foreign bundles into the profile.',
    },
  },
  {
    version: 'v0.16.0',
    date: '2026-10-17',
    title: { zh: 'Agent Teams、Auto review 与 DSH 0.2.1', en: 'Agent Teams, Auto review & DSH 0.2.1' },
    desc: {
      zh: '实验性 Agent Teams 上线：/team 开关、Ctrl+A 团队仪表盘、成员消息气泡与只读任务板；Auto review 权限预设带会话级风险确认，且不会成为下一会话的默认；主适配线升到 DSH 0.2.1-rc.2，Release 继续附带一键安装包与各平台便携包。',
      en: 'Experimental Agent Teams lands: /team toggle, Ctrl+A team dashboard, member message bubbles and a read-only task board; the Auto review permission preset adds a session-scoped risk confirmation and never becomes the next session default; the primary line moves to DSH 0.2.1-rc.2, with the one-click installer and portable bundles in every release.',
    },
  },
  {
    version: 'v0.15.0',
    date: '2026-10-13',
    title: { zh: '独立入口、原生光标与模型/侧问改版', en: 'Standalone entry, native cursor & model/BTW redesign' },
    desc: {
      zh: 'dsh-tui 拥有自己的入口与组装根；/plugins 正式改为 /plugin（无弃用别名），TUI 设置迁到 ~/.dsh-tui/settings.json；/model 同页选模型与推理档位，原生光标动画、任务完成通知、/btw 侧问面板与跨内核会话预加载一并到位。',
      en: 'dsh-tui gets its own entry and composition root; /plugins becomes /plugin with no alias, TUI settings move to ~/.dsh-tui/settings.json; /model picks model and reasoning effort on one page, alongside native cursor animation, task-completion notifications, the /btw side panel and cross-kernel session preloading.',
    },
  },
  {
    version: 'v0.14.0',
    date: '2026-10-07',
    title: { zh: '多内核（Claude / Codex）与 Agent 工作台', en: 'Multi-kernel (Claude / Codex) & Agent workspace' },
    desc: {
      zh: '同一套界面可把会话跑在 DSH、Claude 或 Codex 上：/kernel 选择、/channel 渠道档案、非 DSH 权限入口；新增 Agent 团队工作台、/btw 常驻侧线程、/trace 与任务观测、重做的 Markdown 渲染。Claude 与 Codex 仍标为实验性。',
      en: 'The same UI can run a session on DSH, Claude or Codex: /kernel selection, /channel profiles and a non-DSH permission entry; plus an Agent workspace, a persistent /btw side thread, /trace and task observability, and a reworked Markdown renderer. Claude and Codex remain experimental.',
    },
  },
  {
    version: 'v0.13.0',
    date: '2026-10-04',
    title: { zh: '侧栏大改版、桌面宠物与主题实时预览', en: 'Side-panel overhaul, desk pets & live theme preview' },
    desc: {
      zh: '侧栏新增信息、轨迹、工作目录面板，标签可点击、悬停并一键全屏；宠物可拖动互动，启动页有吉祥物；主题选择器实时预览；后台任务卡成组折叠、Ctrl+Z 词级撤销、输入历史按项目隔离，并修正缓存计价与鼠标上报。',
      en: 'The side panel gains info, trajectory and working-directory panels with clickable, hoverable tabs and fullscreen; draggable desk pets and a launchpad mascot; live theme preview; grouped background-task cards, word-level Ctrl+Z undo, per-project input history, and fixes for cache pricing and mouse reports.',
    },
  },
  {
    version: 'v0.12.0',
    date: '2026-09-30',
    title: { zh: '内置账号登录、实时任务面板与随包 AI 手册', en: 'Built-in account login, live jobs panel & bundled AI guide' },
    desc: {
      zh: 'ChatGPT/Codex、Claude、Grok 订阅登录收进标准 profile，DeepSeek 浏览器授权与 /model 的 deepseek-account 路由可用；/jobs 实时显示进度与输出；随包 AI 手册支持 /dsh-tui-guide；适配 DSH 0.2.0-rc.2。',
      en: 'ChatGPT/Codex, Claude and Grok subscription login move into the standard profile, with DeepSeek browser auth and the deepseek-account route in /model; /jobs shows live progress and output; the bundled AI guide answers /dsh-tui-guide; DSH 0.2.0-rc.2 support.',
    },
  },
  {
    version: 'v0.11.2',
    date: '2026-09-29',
    title: { zh: '透明终端图像：公式、立绘与照片', en: 'Transparent terminal images: formulas, portraits & photos' },
    desc: {
      zh: 'LaTeX 公式渲染成真图（Kitty/Sixel）并默认透明底，点击放大 2 倍预览；标题女仆娘立绘与聊天照片同样透出终端壁纸，底色每面可配；/settings 整理为浅主题平铺 + 深域子页。',
      en: 'LaTeX math renders as real images (Kitty/Sixel) with a transparent backing by default and click-to-zoom previews; the maid portrait and chat photos float on your wallpaper too, with per-surface backing settings; /settings reorganised into inline topics plus deep subpages.',
    },
  },
  {
    version: 'v0.11.1',
    date: '2026-09-26',
    title: { zh: '状态线语义归插件、TUI 只读', en: 'Plugin-owned status line semantics' },
    desc: {
      zh: '工作状态语义全部归 dsh-working-activity 0.5.0，TUI 只读投影；后台会话不再覆盖屏上会话的状态线。',
      en: 'Working-status semantics move entirely to dsh-working-activity 0.5.0 with the TUI reading a read-only projection; background sessions no longer overwrite the status line of the on-screen session.',
    },
  },
  {
    version: 'v0.11.0',
    date: '2026-09-24',
    title: { zh: '三合一会话管理 + IDE 选区通道', en: 'Unified session manager & IDE selection channel' },
    desc: {
      zh: '/resume、/agentview、/bg 合并为三合一会话管理界面；IDE 选区实时徽标随提交自动附加，新增 safe mode、Mermaid 字符图渲染与图片入站降采样，适配 DSH 0.1.7-rc.1。',
      en: '/resume, /agentview and /bg merge into one session manager; IDE selections get live badges auto-attached on submit, plus safe mode, Mermaid diagrams as Unicode art, inbound image downsampling, and DSH 0.1.7-rc.1 support.',
    },
  },
  {
    version: 'v0.10.2',
    date: '2026-09-17',
    title: { zh: '稳定性修复批次', en: 'Stability fixes' },
    desc: {
      zh: '修复空会话误判导致恢复后历史消失、滚动跳转白屏、长对话流式渲染与长文本绘制卡顿，以及回退分支残留的待处理队列。',
      en: 'Fixes history vanishing after resume on empty-session misdetection, blank screens on scroll jumps, streaming and long-text paint jank in long conversations, and stale pending queues left on rewind branches.',
    },
  },
  {
    version: 'v0.10.1',
    date: '2026-09-10',
    title: { zh: '上下文进度条默认开启', en: 'Context progress bar on by default' },
    desc: {
      zh: '超长单行可折叠并支持鼠标交互；适配 DSH 0.1.5-rc.1，deepseek-flash 成为新默认模型。',
      en: 'Long lines fold with mouse support; DSH 0.1.5-rc.1 support with deepseek-flash as the new default model.',
    },
  },
  {
    version: 'v0.10.0',
    date: '2026-09-08',
    title: { zh: '终端图片预览与鲸鱼动画', en: 'Terminal image previews & whale animation' },
    desc: {
      zh: 'Sixel / Kitty 终端图片预览与大图图库，像素鲸鱼点击唤醒动画，/agentview 会话总览，全屏草稿编辑器与 /jobs 后台任务。',
      en: 'Sixel / Kitty terminal image previews with a gallery, click-to-wake whale animation, /agentview session overview, a fullscreen draft editor, and /jobs background tasks.',
    },
  },
  {
    version: 'v0.9.3',
    date: '2026-08-26',
    title: { zh: '单文件便携包 + 余额查询', en: 'Single-file portable bundle & balance check' },
    desc: {
      zh: '跨平台单文件便携包构建与自更新，/settings 自动保存，/balance 查询 DeepSeek 余额与状态栏花费估算。',
      en: 'Cross-platform single-file portable build with self-update, /settings auto-save, and /balance for DeepSeek balance and per-session cost estimates.',
    },
  },
  {
    version: 'v0.9.1',
    date: '2026-08-25',
    title: { zh: 'OAuth 登录与会话回顾', en: 'OAuth login & session recap' },
    desc: {
      zh: '账号 OAuth 登录（dsh-auth）、/recap 会话自动总结、@ 引用行区间，以及 /restart 保会话重启与 /reload 软重载。',
      en: 'OAuth account login (dsh-auth), /recap auto-session summaries, @ line-range references, plus /restart session-preserving restart and /reload soft reload.',
    },
  },
  {
    version: 'v0.9.0',
    date: '2026-08-23',
    title: { zh: '全屏默认 + 鼠标全覆盖', en: 'Fullscreen by default & full mouse support' },
    desc: {
      zh: 'fullscreen 改为出厂默认，新增时间线导航栏，鼠标交互全覆盖，长会话性能显著优化。',
      en: 'Fullscreen becomes the default, a timeline rail is added, mouse interaction is covered throughout, and long-session performance is significantly improved.',
    },
  },
]

export const ARCH_PIPE: Pair[] = [
  { zh: 'dsh profile', en: 'dsh profile' },
  { zh: 'dsh-base', en: 'dsh-base' },
  { zh: 'Cordis patch', en: 'Cordis patch' },
  { zh: 'Agent preset + DSH services', en: 'Agent preset + DSH services' },
  { zh: 'session / event', en: 'session / event' },
  { zh: 'Channel 投影', en: 'Channel projection' },
  { zh: 'React 组件', en: 'React components' },
  { zh: 'Ink / Yoga 渲染器', en: 'Ink / Yoga renderer' },
  { zh: 'terminal', en: 'terminal' },
]

export const ARCH_POINTS: { t: Pair; d: Pair }[] = [
  {
    t: { zh: 'Gentle Mist Blue 配色', en: 'Gentle Mist Blue palette' },
    d: {
      zh: '雾蓝只承担品牌、焦点、交互与高亮，正文保持中性灰；OSC 11 自动检测终端背景，无响应时回退深色。',
      en: 'Mist blue carries only brand, focus, interaction, and highlights while body text stays neutral gray; OSC 11 auto-detects the terminal background and falls back to dark when there is no response.',
    },
  },
  {
    t: { zh: '事件驱动渲染', en: 'Event-driven rendering' },
    d: {
      zh: 'session/event 事件流 → 增量差分渲染，滚动状态独立维护，终端输出只做差分。',
      en: 'The session/event stream drives incremental differential rendering; scroll state is maintained independently and terminal output commits only diffs.',
    },
  },
  {
    t: { zh: '布局级虚拟化', en: 'Layout-level virtualization' },
    d: {
      zh: '屏幕外消息行渲染为「量高占位符」，子树完全不参与布局 —— 长会话每帧成本 O(可视窗口)。',
      en: 'Off-screen message rows render as measured-height placeholders whose subtrees skip layout entirely — per-frame cost for long sessions is O(visible window).',
    },
  },
  {
    t: { zh: '上下文进度条 + TPS 仪表', en: 'Context progress bar + TPS gauge' },
    d: {
      zh: '最大余数法分段着色 + 多级缩略读数；流式 1/8 格 gauge、min-max sparkline、速度语义色（≥50 绿 / ≥20 黄 / <20 红）。',
      en: 'Largest-remainder segmented coloring plus multi-level abbreviated readouts; streaming 1/8-cell gauge, min-max sparkline, and speed-semantic colors (≥50 green / ≥20 yellow / <20 red).',
    },
  },
  {
    t: { zh: 'working-activity 生态', en: 'The working-activity ecosystem' },
    d: {
      zh: '工作状态行消费 dsh-working-activity 的 log-only activity/status 事件，与 Web UI 同一数据源。',
      en: 'The status line consumes log-only activity/status events from dsh-working-activity — the same data source as the Web UI.',
    },
  },
  {
    t: { zh: '安全边界', en: 'Security boundary' },
    d: {
      zh: '不实现独立沙箱，沿用当前 DSH profile 的文件、Shell、sandbox 与 approval 策略；含敏感凭证的环境请先检查 profile 配置。',
      en: 'No separate sandbox: the TUI inherits the file, shell, sandbox, and approval policies of the current DSH profile; check the profile config first in environments with sensitive credentials.',
    },
  },
]

export const GUIDE_CARDS: { href: string; title: Pair; desc: Pair }[] = [
  { href: './getting-started/', title: { zh: '安装与快速开始', en: 'Getting started' }, desc: { zh: '环境要求、npm 安装、启动、恢复与更新。', en: 'Requirements, npm install, launch, resume, and updates.' } },
  { href: './features/', title: { zh: '功能特性', en: 'Features' }, desc: { zh: '终端交互、Agent 状态、会话工作流与性能。', en: 'Terminal interaction, agent status, session workflow, and performance.' } },
  { href: './commands/', title: { zh: '命令参考', en: 'Commands' }, desc: { zh: '会话、模型、技能、MCP 与开发辅助命令。', en: 'Session, model, skills, MCP, and developer commands.' } },
  { href: './shortcuts/', title: { zh: '快捷键', en: 'Shortcuts' }, desc: { zh: '键盘、鼠标、剪贴板与终端兼容性。', en: 'Keyboard, mouse, clipboard, and terminal compatibility.' } },
  { href: './architecture/', title: { zh: '架构与安全', en: 'Architecture' }, desc: { zh: '插件挂载、事件投影、虚拟化和安全边界。', en: 'Plugin mounting, event projection, virtualization, and security boundaries.' } },
  { href: './faq/', title: { zh: '常见问题', en: 'FAQ' }, desc: { zh: '名称关系、安装、平台、更新和会话恢复。', en: 'Naming, installation, platforms, updates, and session recovery.' } },
]

export const FAQ_ITEMS: { question: Pair; answer: Pair }[] = [
  {
    question: { zh: 'dsh-TUI 是什么？', en: 'What is dsh-TUI?' },
    answer: {
      zh: 'dsh-TUI 是 DeepSeek Harness 的 Claude Code 风格全屏终端界面插件，提供流式 Markdown、结构化工具卡、会话管理、实时 Agent 状态和终端原生交互。',
      en: 'dsh-TUI is a Claude Code-style fullscreen terminal interface plugin for DeepSeek Harness, with streamed Markdown, structured tool cards, session management, live agent status, and terminal-native interaction.',
    },
  },
  {
    question: { zh: 'DSHTUI、dsh-tui、DSH TUI 是同一个项目吗？', en: 'Do DSHTUI, dsh-tui, and DSH TUI mean the same project?' },
    answer: {
      zh: '是。dsh-TUI 是项目的标准写法；DSHTUI、dsh-tui、DSH TUI 都指同一个项目。DSH 是底层 DeepSeek Harness 的简称。',
      en: 'Yes. dsh-TUI is the styled project name; DSHTUI, dsh-tui, and DSH TUI all refer to the same project. DSH abbreviates the underlying DeepSeek Harness.',
    },
  },
  {
    question: { zh: '如何安装 dsh-TUI？', en: 'How do I install dsh-TUI?' },
    answer: {
      zh: '准备 Node.js ^24.22.3 或 ≥26.13.1（DSH 0.3.x）与 pnpm 10+，全局安装官方 dsh CLI 和 dsh-TUI 插件，然后运行 dsh-tui（或 dst）即可启动；也可直接下载一键整合包或 Windows 离线安装器。',
      en: 'Get Node.js ^24.22.3 or >=26.13.1 (for DSH 0.3.x) and pnpm 10+, globally install the official dsh CLI and dsh-TUI plugin, then run dsh-tui (or dst) — or use the one-click setup bundle / Windows offline installer.',
    },
  },
  {
    question: { zh: '支持哪些操作系统？', en: 'Which operating systems are supported?' },
    answer: {
      zh: '支持 Windows、macOS 和 Linux。不同终端对扩展键盘协议、剪贴板和 OSC 52 的支持可能有所不同。',
      en: 'Windows, macOS, and Linux are supported. Terminal support for the extended keyboard protocol, clipboard, and OSC 52 may vary.',
    },
  },
  {
    question: { zh: '安装插件会修改 DeepSeek Harness 核心吗？', en: 'Does installing the plugin modify the DeepSeek Harness core?' },
    answer: {
      zh: '不会。dsh-TUI 通过 Cordis patch 作为插件挂载，会话、模型调用、工具执行与持久化仍由现有 DSH 服务负责；卸载后不会留下核心补丁。',
      en: 'No. dsh-TUI mounts as a plugin through a Cordis patch; sessions, model calls, tool execution, and persistence stay with the existing DSH services, and no core patch remains after uninstall.',
    },
  },
]

export const FOOTER_GROUPS: { name: Pair; links: { label: Pair; href: string }[] }[] = [
  {
    name: { zh: '项目', en: 'Project' },
    links: [
      { label: { zh: 'GitHub 仓库', en: 'GitHub repo' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI' },
      { label: { zh: 'npm 包', en: 'npm package' }, href: 'https://www.npmjs.com/package/@deepseek-harness-tui/dsh-tui' },
      { label: { zh: 'Issues', en: 'Issues' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/issues' },
      { label: { zh: 'MIT License', en: 'MIT License' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/LICENSE' },
    ],
  },
  {
    name: { zh: '文档', en: 'Docs' },
    links: [
      { label: { zh: '安装与快速开始', en: 'Getting started' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/getting-started.md' },
      { label: { zh: '配置参考', en: 'Configuration' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/configuration.md' },
      { label: { zh: '主题系统', en: 'Themes' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/themes.md' },
      { label: { zh: '架构与限制', en: 'Architecture & limits' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/architecture.md' },
    ],
  },
  {
    name: { zh: '社区', en: 'Community' },
    links: [
      { label: { zh: 'QQ 群', en: 'QQ group' }, href: '#contact' },
      { label: { zh: '微信群', en: 'WeChat group' }, href: '#contact' },
      { label: { zh: 'Discussions', en: 'Discussions' }, href: 'https://github.com/dsh-tui-ecosystem/dsh-tui-site/discussions' },
    ],
  },
  {
    name: { zh: '生态', en: 'Ecosystem' },
    links: [
      { label: { zh: 'dsh-working-activity', en: 'dsh-working-activity' }, href: 'https://github.com/ccch1mneyyy/dsh-working-activity' },
      { label: { zh: '社区友链', en: 'Community links' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/links.md' },
      { label: { zh: '贡献指南', en: 'Contributing' }, href: 'https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/contributing.md' },
    ],
  },
]
