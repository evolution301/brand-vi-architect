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
2. **⛔ 每个模块必出多版本（V1/V2/V3）给用户自由混搭，严禁一套模板强卖给所有人！**
   - 在 Stage 2 产出的交互式 HTML 工作台（基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 按**该用户自己的真实行业**定制）中，**绝不允许只给配色换皮而所有模块共用 1 套固定版式**！
   - 必须为以下**每一个核心模块都设计 2–3 套结构与视觉完全不同的真实版本（V1 / V2 / V3）**，支持用户逐模块独立点选混搭（例如：配色选 V4 + 字体选 V2 + Header 选 V2 + Hero 选 V3 + 表单选 V2 + Footer 选 V3 + Post 选 V2 + 404 选 V2 + Thank You 选 V1）：
     - 色彩方向（3–4 套） · 字体声线（3–4 套） · 辅助图形（3 套） · 按钮与圆角语言（3 套）
     - **Header 导航**（3 套不同结构：如极简单行 / 居中双层 / 导购搜索型）
     - **Hero 首屏**（3 套不同构图：全出血左下 / 居中宽舞台 / 左文右视觉）
     - **表单体系**（3 套不同形态：双列框式 / 极简下划线 / 左信息右表单分栏）
     - **Footer 页脚**（3 套不同架构：深底多列权威 / 纯白极简杂志 / 双层全宽 CTA 增长）
     - **文章详情 Post Demo**（3 套阅读布局：三栏 TOC 文档 / 单栏居中社论 / 双栏内容营销）
     - **404 错误页**（3 套恢复设计：极简大数字 / 搜索+恢复卡 / 左右分栏直达）
     - **Thank You 确认页**（3 套转化承接：回执+3步轴 / 居中+资料下载 / 双栏+即时预约快道）
   - 严禁套用无关行业的写死文案，所有示例标题、产品词、字段名必须结合 Stage 1 访谈结果按用户真实行业现写！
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

## Stage 2：生成可交互 HTML 全量选型确认工作台（Interactive HTML Workbench）

拿到访谈答案后，结合 [industry-archetypes.md](./skills/brand-vi-architect/references/industry-archetypes.md)、[supergraphic-math-rules.md](./skills/brand-vi-architect/references/supergraphic-math-rules.md) 与 [frontend-system-checklist.md](./skills/brand-vi-architect/references/frontend-system-checklist.md)，在项目内生成 **`vi-system/index.html`**（单文件独立可双击打开，零构建、零裂图）。

**⛔ 专业前端全量交付铁律（严禁偷工减料！）**：工作台绝不能只画几个色块和按钮，必须完整呈现以下 **12 大专业前端维度 + 顶部选型栏 + 底部签字导出器**：

1. **顶部实时选型控制台**：提供 **2–3 套有明显差异的视觉方向预设（A / B / C）** + **字体声线切换** + **圆角风格切换（0px / 4px / 8px）** + **表单风格切换（框式 / 下划线式）**，点击即可整页实时换装对比。
2. **品牌基础（VI · 01）**：Logo 数学比例尺（`X` 单位、`≥0.5X` 净空）+ `<48px` Favicon `50% → 75%` 视觉补偿 + 色彩比例带 & 点击复制色卡（含 WCAG 对比度与禁用色红线）+ 双字体排印尺（`tabular-nums`）。
3. **空间栅格与视觉物理（VI · 02）**：12 列响应式栅格与断点（`1440 / 1024 / 390`）、`4/8/16/24/32/48/64/96px` 空间刻度尺、统一线宽线性图标集、动效物理曲线（禁 `transition: all`）与 Z-Index 图层表。
4. **专属辅助图形（VI · 03）**：原创 Supergraphic + 5 条数学取景铁律（大小/出血位置/方向/留白/单页仅 1 组）。
5. **全量按钮矩阵（C · 01）**：Primary / Secondary Outline / Ghost / On-Dark Inverted / Dark Outline / Danger / Icon-only / Expanding Link × SM/MD/LG 三档 × Hover/Active/Focus/Disabled/Loading 全态。
6. **完整表单生态（C · 02）**：Text / Email / Tel / 单箭头 `<select>` / Textarea / Radio / Checkbox / Switch / Range 滑块 / 多文件图纸上传槽位（递增计数）+ Valid/Error/Disabled 校验态 + 完整商业询盘表单样板。
7. **全局导航与页脚（C · 03 & C · 04）**：纯白常态 Header + 透明深底 Header + 可展开 3 列 Mega-Menu + 原生移动端侧滑 Drawer + 多语言/RTL 镜像 + 面包屑 + 分页器 + 4 列完整商业 Footer（含订阅与法务底条）+ GDPR Cookie 横幅。
8. **商业核心模块与 PDP 产品详情（C · 05）**：产品详情页（PDP）核心骨架（主图缩略切换 + 规格/材质选择 + 阶梯价/MOQ + CTA）+ 案例 Lookbook + 原生 `<dialog>` 高清灯箱（Lightbox）+ 客户证言/数据对比。
9. **系统状态与品牌单色图表（C · 06）**：4 态语义告警条、空状态、骨架屏、步骤条、无障碍 Tabs（含 `hidden="until-found"` 防点击拦截修复）、原生 `<details>` 手风琴、品牌单色阶数据可视化 + **每块底部的 AI 用法与禁用短评**。
10. **完整整页模板舞台（T · 01，浏览器画框可切换审阅）**：
    - **Blog Archive 博客归档列表页**（分类筛选 + 搜索 + 1+2 精选流 + 分页）；
    - **Single Post 文章详情页 Demo**（面包屑 + H1 + 作者/日期 + 左侧粘性 TOC + `65ch` 正文/引用/参数表 + 侧边栏 CTA）；
    - **404 Not Found 恢复页**（大号 `404` + 搜索框 + 3 个恢复入口 + 返回首页 CTA）；
    - **Thank You 提交确认页**（回执编号 + 3 步预期时间轴 + 画册下载 + 即时联系通道）。
11. **跨媒介延展（P · 01）**：`16:9` / `3:4` / `9:16` / `A4` 四画幅版式 + 8 类按演讲句型拆分的 PPT 缩略矩阵。
12. **底部「签字确认 & 复制定稿指令」面板**：实时汇总视觉方向、字体、圆角倾向、表单风格、勾选的全部组件与整页模板，一键复制发回 AI 进入 Stage 3。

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
