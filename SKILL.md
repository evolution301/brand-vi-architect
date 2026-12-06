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
2. **逐模块多方案自主选型原则（禁止单一固定版式）**：
   - 在 Stage 2 产出的交互式 HTML 工作台（基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 按用户真实行业定制）中，**禁止仅换配色而所有模块共用同一套固定布局**；
   - 必须为以下每个核心模块提供 **5–6 套结构各异的专业候选方案（V1–V5/V6）**，支持用户逐项独立选定并自由组合：
     - 色彩方向（6 套） · 字体声线（6 套） · 辅助图形（5 套） · 按钮与几何语言（5 套）
     - **Header 导航**（6 套：极简单行 / 居中双层杂志 / 商业导购搜索 / 悬浮岛屿 / 极简抽屉触发 / 企业双排双 CTA）
     - **Hero 首屏**（6 套：全出血左下 / 居中宽舞台 / 左文右视觉 / 上文下三格 / 居中搜索直达 / 左图右策展）
     - **表单体系**（6 套：双列框式 / 建筑下划线 / 左右分栏转化 / 居中单列聚焦 / 三步交互向导 / 单行快捷转化）
     - **Footer 页脚**（5 套：深底多列权威 / 纯白极简杂志 / 双层全宽 CTA 增长 / 巨型品牌字标宣言 / 紧凑单行）
     - **文章详情 Post Demo**（5 套：三栏 TOC 文档 / 单栏居中社论 / 双栏内容营销 / 深底杂志封面头 / 摘要卡+长文）
     - **404 错误页**（5 套：极简大数字 / 搜索+恢复卡 / 左右分栏直达 / 工程坐标诊断 / 深色画廊兜底）
     - **Thank You 确认页**（5 套：回执+3步轴 / 居中+资料下载 / 双栏+即时预约 / 摘要核对收据单 / 案例推荐延展）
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

## Stage 2：生成 Storybook 级可交互选型工作台（Interactive HTML Workbench）

拿到访谈答案后，结合 [industry-archetypes.md](./skills/brand-vi-architect/references/industry-archetypes.md)、[supergraphic-math-rules.md](./skills/brand-vi-architect/references/supergraphic-math-rules.md) 与 [frontend-system-checklist.md](./skills/brand-vi-architect/references/frontend-system-checklist.md)，生成 **`vi-system/index.html`**（单文件独立可双击打开，零构建、零裂图）。

**⛔ v6.0 旗舰工作台强制标准（严禁退回粗糙单页长表）**：
- **Storybook 双栏壳体 + CSS `@container` 容器查询**：左侧固定 4 大章目录 Sidebar（每个面板实时显示当前所选版本徽标 `V1–V6` + **审阅状态圆点：绿=通过 / 棕=需修改 / 红=不要**）+ 右侧沉浸单面板画布 + 底部 `Prev / Next` 章节翻页 + 真实窗口与 `768px / 390px` 模拟器完全同构的 `@container` 响应式坍缩（含窄屏自动转卡片表格）；
- **每页底部内联审阅条（`.rv-strip`）**：用户在任意面板底端可随时标记「通过 / 需修改 / 不要」并填写单页备注，实时同步到总表与左侧状态点；
- **顶部真视口与方向模拟器**：内置 **`Desktop / 768px / 390px`** 真实响应式画布塌缩模拟 + **`LTR / AR RTL`** 一键切换；
- **每模块 5–6 套结构各异方案（共 60 套）**：色彩（6）、排印（6）、辅助图形（5）、栅格·动效曲线对比器·按钮几何（5）、Header（6）、Hero（6）、表单含三步向导（6）、系统反馈·弹窗·双通道悬浮客服、Footer（5）、Post + GEO 直答盒 & E-E-A-T（5）、404（5）、Thank You（5）；
- **第 13 面板「审阅决策与 AI 交付中心」**：四步上手导览 + 审阅进度条 + 审阅人/期望日期 + 逐页结论总表 + 关键项目决策单选（带「推荐」徽标）+ 上线范围与 `P0 / P1 / P2` 优先级矩阵 + 吸底工具栏（`localStorage` 保存进度 / 复制交付指令 / 导出 `.md` / 导出 `.json` / **导入 `.json` 跨端续审** / 清空重来）。

> **交付给用户确认时的引导话术**：明确告知 HTML 文件路径（或本地预览命令），邀请用户在浏览器中切换 A/B/C 方向、点测弹窗/Tabs/色卡，并勾选底部的确认项把定稿指令发回，或直接提出想微调的细节（如“保留方案 A 的配色，但把圆角改成 4px”）。

---

## Stage 3：用户签字定稿 & 冻结为 AI 长期资产

收到用户在 HTML 工作台复制回传的定稿指令，**或直接读取用户放进项目目录的 `brand-vi-handover.json` / `brand-vi-checklist.md` 确认单文件**后，严格按其选定的 11 项视觉方案与 Checklist 已勾选清单，一次性完成 **5 件交付物落盘**：

1. **归档旧冲突文档（改造旧站必做）**：将历史过时设计规范移入 `_backup_pre_vi/`，确保仓库只留 1 份唯一真理源（SSOT）。
2. **输出 `vi-system/BRAND_VI_SYSTEM.md`**：将用户签字的数学比例、色值、排印、辅助图形 5 铁律、组件选型表与禁用红线固化为唯一权威文档。
3. **输出 `vi-system/tokens.css`**：可直接被生产环境引入的 `:root` CSS 变量与基础组件样式（含语义色、字号尺、动效缓动与 `prefers-reduced-motion`）。
4. **冻结最终版 `vi-system/index.html`（4 大章 15 面板单文件终极审阅版）**：按用户选定组合生成自包含单文件 HTML（支持将品牌 Logo 等核心资产 Base64 内嵌实现零断链分发），保留左侧目录、顶部 `Desktop / 768px / 390px` 视口模拟、`LTR / RTL` 切换、真实品牌情绪板、动效曲线对比器、逐字段校验表单、悬浮客服挂件、双端抽屉并排对比、GEO + E-E-A-T 3 栏 Post、404、Thank You 与 PPT 句型矩阵。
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
