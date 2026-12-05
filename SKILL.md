---
name: brand-vi-architect
description: >-
  Interactive Brand VI 2.0 & Saturated UI Component System architect for new
  websites and legacy site redesigns. Guides the user through a structured
  multi-turn brand interview (audience, existing assets, visual direction,
  sister-site separation, business modules), generates a self-contained
  interactive HTML workbench where the user previews and selects visual
  directions, logos/supergraphics, color ratios, typography, components, and
  PPT layouts, and freezes the approved choices into production tokens, a
  dedicated site Skill, and synced AGENTS.md / CLAUDE.md rules.
---

# Brand VI Architect — 交互式品牌 VI 2.0 与组件库架构师

> **核心理念**：不要在没有 VI 与组件规范前直接让 AI 写页面——否则首页、内页、表单、博客、PPT 会迅速退化成“每页一个样的廉价 AI 模板”。本技能强制执行 **「先访谈摸底 → 出可交互 HTML 让用户亲眼挑 → 用户签字定稿 → 冻结成专属 Skill 锁死整站审美」** 四段式闭环。

---

## 何时触发本技能

- 用户准备**从零搭建新官网 / 品牌独立站 / 落地页 / 内部应用**，希望建立统一高级的品牌视觉识别（VI）与 UI 组件库；
- 用户准备**改造、升级、规范化已有旧网站**，解决颜色乱、字体杂、页面风格割裂、移动端错位等问题；
- 用户说：“先帮我定一下网站 VI / 设计系统”、“改造旧站前先统一风格”、“做一套组件库和 PPT 模板给 AI 长期复用”。

---

## 执行铁律（不可跳过）

1. **绝不盲写代码**：未完成 **Stage 1 交互式访谈** 并拿到用户核心偏好前，禁止直接输出最终定稿 VI。
2. **必须交付“可打开挑选的完整 HTML”**：在 Stage 2 必须产出一个**单文件、双击浏览器即开、零裂图**的交互式选型确认工作台（基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 定制），让用户在浏览器里真点、真切、真看后自行签字确认，严禁只给纯文字 Markdown 让用户凭空脑补！
3. **多站/多品牌严格零串台**：若用户同一公司有多个站点面向不同客户群体，必须按受众做彻底风格区隔（色彩比例、字体声线、几何圆角/投影、辅助图形、组件重心、PPT 句型全部区隔，绝不换色套皮）。
4. **必须闭环成 AI 可执行的项目资产**：用户签字确认后，必须把定稿打包成项目专属 Skill 并同步写入目标仓库的 `AGENTS.md`（及 `CLAUDE.md` / 角色规范），杜绝 VI 做完放网盘吃灰。

---

## Stage 0：场景分流（新站冷启动 vs 旧站规范改造）

在第一轮回复中先确认模式并给出简短价值说明：
- **若是改造旧站**：
  1. 先读取目标仓库现有的全局 CSS、字体声明、Logo 路径、旧设计文档与线上核心页面（**严禁凭记忆猜颜色和字体**）；
  2. 输出一份简明的 **《旧站视觉资产与冲突诊断表》**：列出「必须保留的品牌资产（如 Logo、核心品牌色）」vs「必须清理的冲突/屎山（如 3 套以上混用字体、低对比度文字、多份打架的旧设计文档）」。
- **若是新建网站**：直接进入 Stage 1 交互式访谈。

---

## Stage 1：渐进式交互品牌访谈（Guided Brand Interview）

详细话术与选项库见 [references/brand-interview-playbook.md](./skills/brand-vi-architect/references/brand-interview-playbook.md)。
**严禁一次性甩出 20 道大问卷吓跑用户！** 按 **2–3 轮、每轮 2–3 个清晰选择题（附推荐项）** 的节奏推进，拿齐以下 6 维核心信息：

| 维度 | 必须问清的决策点 |
|---|---|
| **1. 业务模式与买家画像** | 面向谁？（B2B 制造大厂 / 展厅与定制服务 / B2C 消费品牌 / 科技 SaaS / 专业咨询）——决定整套组件库重心 |
| **2. 既有资产与隔离要求** | 是否有现成 Logo 与必须保留的品牌主色？是否有同公司姐妹站需要彻底区隔？ |
| **3. 气质方向与禁用红线** | 偏好哪种视觉性格（建筑冷峻 / 黑白画廊 / 克制科技 / 温润自然 / 杂志编辑），或给出 1–3 个对标网站？**最讨厌什么元素**（如不要金色、不要大圆角、不要蓝紫渐变）？ |
| **4. 饱和业务组件需求** | 你的买家在网站上最常看、最常点什么？（如参数规格表、材质色卡、装柜/起订量核算、案例灯箱、多附件询盘弹窗、SKU 选择器、多语言 RTL、数据看板等） |
| **5. 跨媒介延展范围** | 除了网页，是否需要同步生成 `16:9 提案 PPT`、`3:4 社媒卡片`、`9:16 短视频封面`、`A4 规格书/报价单` 版式规范？ |
| **6. 技术栈与发布环境** | WordPress / Next.js / Shopify / 纯静态 HTML？是否含多语言（特别是阿拉伯语等 RTL）？ |

---

## Stage 2：生成可交互 HTML 选型确认工作台（Interactive HTML Workbench）

拿到访谈答案后，结合 [references/industry-archetypes.md](./skills/brand-vi-architect/references/industry-archetypes.md) 与 [references/supergraphic-math-rules.md](./skills/brand-vi-architect/references/supergraphic-math-rules.md)，在项目内生成 **`vi-system/index.html`**（单文件独立可双击打开，零构建、零外部断链图）。

该 HTML 必须包含以下 **7 大交互板块 + 顶部选型栏 + 底部签字确认导出器**：

1. **顶部交互选型栏**：提供 **2–3 套有明显差异的视觉方向预设（A / B / C）** + **字体声线切换**，用户点击按钮即可整页实时预览配色、排印、圆角、阴影与辅助图形的变化。
2. **VI · 01 标志数学网格与小尺寸补偿**：以基准单位 `X` / `H` 标注安全净空（`≥ 0.5X`）、最小屏幕尺寸，以及 **`<48px`（如 `32px` Favicon）强制切单标并放大至 `75%`** 的视觉补偿示范。
3. **VI · 02 色彩比例尺与语义状态色**：展示主色比例条（如 `75/15/10` 或 `80/18/2`）、一键复制色卡（附 WCAG AA/AAA 对比度标识）、4 态语义色（Success / Warning / Error / Info）及**明确禁用色红线**。
4. **VI · 03 排印字阶标本**：最多 2 套字体族、严格 3 档正文字号、`font-variant-numeric: tabular-nums` 等宽数字示范（绝不额外引入第 3 套等宽字体）。
5. **VI · 04 专属辅助图形（Supergraphic）与 5 条数学取景铁律**：从品牌 DNA 推导 1 套原创几何辅助图形，并以精确 SVG + 约束表锁死 **大小、位置（出血）、方向、留白、数量（单画幅仅 1 组）**。
6. **VI · 05 跨媒介四画幅版式**：同屏呈现 `16:9`、`3:4`、`9:16`、`A4` 四种真实长宽比样张及标志落角位置。
7. **C · 01 & C · 02 饱和式 UI 组件库 + AI 规则短评**：
   - 原子状态全覆盖：按钮全态、表单输入/校验/单箭头 `<select>`、4 态语义提示条、空状态、骨架屏、Toast、原生 `<dialog closedby="any">`、原生 `<details>` 手风琴、无障碍 Tabs；
   - 行业专属高频业务组件 + 品牌单色阶数据可视化；
   - **每个组件模块底部必须写 1–2 行“AI 用法与禁用短评”**；
   - 附带 **P · 01 8 类按演讲句型命名的 PPT/画册版式缩略矩阵**（`cover` / `statement` / `number` / `contrast` / `spec` / `flow` / `case` / `cta`）。
8. **底部「签字确认 & 复制定稿指令」面板**：用户勾选确认方向、字体与所需组件后，一键复制结构化确认指令发回给 AI，进入 Stage 3。

> **交付给用户确认时的引导话术**：明确告知 HTML 文件路径（或本地预览命令），邀请用户在浏览器中切换 A/B/C 方向、点测弹窗/Tabs/色卡，并勾选底部的确认项把定稿指令发回，或直接提出想微调的细节（如“保留方案 A 的配色，但把圆角改成 4px”）。

---

## Stage 3：用户签字定稿 & 冻结为 AI 长期资产

收到用户在 HTML 工作台确认的最终方案后，一次性完成 **5 件交付物落盘**：

1. **归档旧冲突文档（改造旧站必做）**：将历史过时设计规范移入 `_backup_pre_vi/`，确保仓库只留 1 份唯一真理源（SSOT）。
2. **输出 `vi-system/BRAND_VI_SYSTEM.md`**：将用户签字的数学比例、色值、排印、辅助图形 5 铁律、组件选型表与禁用红线固化为唯一权威文档。
3. **输出 `vi-system/tokens.css`**：可直接被生产环境引入的 `:root` CSS 变量与基础组件样式（含语义色、字号尺、动效缓动与 `prefers-reduced-motion`）。
4. **冻结最终版 `vi-system/index.html`**：锁定选定方案为默认呈现，作为团队长期活体参考手册。
5. **打包站点专属 Skill 并强制同步目标项目认知层**：
   - 创建项目专属 Skill：`.agents/skills/<brand-slug>-vi-ui/SKILL.md`（及本机全局镜像 `~/.agents/skills/<brand-slug>-vi-ui/SKILL.md`）；
   - **强制同步项目根目录 `AGENTS.md`（以及项目若使用 `CLAUDE.md` 或角色 `AGENT.md`）**：新增醒目的「品牌 VI 2.0 与组件库唯一真理源」章节，确保今后任何 AI 助手进入该项目都会自动读取并执行，绝不失忆或跑偏。

---

## Stage 4：独立真浏览器验收门禁（必跑）

严格按 [references/web-pitfall-checklist.md](./skills/brand-vi-architect/references/web-pitfall-checklist.md) 执行实测验收，全部清零方可交付：
- [ ] **现代 Web 防坑检查**：共用 `grid-area: 1/1` 的 `hidden="until-found"` Tab 面板已加 `[hidden] { pointer-events: none; z-index: 0; }` 与 `:not([hidden]) { position: relative; z-index: 1; }`；`<summary>` 内未嵌套 `<h3>`；`<dialog>` 未加冗余 `role="dialog"` / `aria-modal`；无 `transition: all`；
- [ ] **零 Console 报错 & 零裂图**：包含内联 75% 补偿版 SVG Favicon（避免 `/favicon.ico` 404）；全部本地资源加载成功；
- [ ] **双视口实测（桌面 `1440×900` + 手机 `390×844`）**：`scrollWidth <= innerWidth` 零横向溢出，全部交互（预设切换、Tabs、弹窗、复制、签字导出）真实点击验证通过；
- [ ] **视觉截图人工/多模态复核**：确认辅助图形不压主文字、顶栏单行不挤压裁切、卡片文字无异常折行。
