---
name: brand-vi-architect
description: >-
  Full-loop Brand Visual Operating System & Interactive VI 2.0 Architect (v7.0)
  for new websites and legacy site redesigns. Runs automated Stage 0 legacy DNA
  extraction, guided brand & voice interviews, generates a self-contained 16-panel
  live brand-fitting HTML workbench (custom brand name, custom Hex with live
  WCAG 2.2 contrast, Logo upload, Light/Dark, Desktop/768/390, RTL, ZH/EN, 74
  options), deterministically compiles DESIGN.md + W3C DTCG 3-layer tokens +
  tokens.css + Tailwind/WordPress adapters + dedicated site Skill + AGENTS.md,
  enforces zero-LLM automated audit gates, and equips Stage 5 steering verbs.
---

# Brand VI Architect v7.0 — 交互式品牌视觉操作系统与组件库架构师

> **核心理念**：不要在没有视觉宪法前让 AI 直接写页面——否则写到第 5 页就会退化成廉价拼凑模板。v7.0 强制执行 **「Stage 0 逆向体检 → Stage 1 渐进访谈 → Stage 2 真品牌试穿工作台拍板 → Stage 3 确定性编译标准资产（`DESIGN.md` + W3C DTCG）→ Stage 4 自动化硬门禁验货 → Stage 5 全生命周期精修治理」** 六段式闭环。

---

## 何时触发本技能

- 用户准备**从零搭建新官网 / 品牌独立站 / 落地页 / 应用界面**，需要确立唯一高级的视觉识别（VI）与设计系统；
- 用户准备**改造、升级、规范化已有旧网站**，需要自动盘点旧站颜色/字体/圆角冲突并平滑收敛；
- 用户说：“先帮我定一下网站 VI / `DESIGN.md` / 设计系统”、“改造旧站前先统一风格”、“做一套防 AI 跑偏的视觉规范和组件库”。

---

## 执行铁律（不可跳过）

1. **绝不盲写页面**：未完成 **Stage 1 交互式访谈** 并经用户在 **Stage 2 工作台** 拍板前，禁止直接输出最终定稿 VI 或盲写整站页面。
2. **真品牌试穿与多方案结构选型（禁止单版式换皮）**：
   - 基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 为用户交付定制工作台，必须覆盖 **4 大章 16 面板、74 套结构方案**，并支持**实时自定义品牌名、自定义品牌主色 Hex（自动推导 Light/Dark 色阶并标注实时 WCAG 2.2 对比度）、本地上传 Logo 校验 `<48px` 75% 补偿**：
     - 基础层：色彩与自定义主色（6+）· 排印声线（6）· 标志上传与辅助图形（5）· 栅格/阻尼动效/按钮几何（5）· **品牌声线与微文案（5）**
     - 壳体与商业层：Header（6）· Hero（6）· **商业模块与 PDP 骨架（5）**· 表单含三步向导（6）· 系统反馈/弹窗/双通道客服（STD）· Footer（5）
     - 整页与跨媒介层：Post + GEO 直答盒与 E-E-A-T（5）· 404（5）· Thank You（5）· **跨媒介四画幅与 PPT 句型（4）**
     - 审阅与直出层：第 16 面板（逐页结论、4 项关键决策、10 项 `P0/P1/P2` 范围、浏览器内实时预览与导出 `DESIGN.md` / `tokens.css` / `tokens.dtcg.json` / `brand-vi-handoff.json`）
   - 严禁套用无关行业写死文案，所有示例标题、产品参数与字段必须贴合用户真实行业。
3. **多站 / 姐妹站严格零串台**：同公司多站点必须从色彩比例、字体声线、几何圆角、辅助图形、品牌声线到商业骨架彻底区隔，严禁换色套皮。
4. **确定性编译 + 实测门禁（禁止口头宣称达标）**：
   - Stage 3 优先调用内置零依赖编译器 [compile-handoff.mjs](./skills/brand-vi-architect/scripts/compile-handoff.mjs) 确定性产出 `DESIGN.md`、W3C DTCG 三层 Token 与 `tokens.css`，消除手工抄写色值错误；
   - Stage 4 必须运行 [audit-vi.mjs](./skills/brand-vi-architect/scripts/audit-vi.mjs) 输出真实对比度比值与扫描结果；**未运行脚本实测前，禁止宣称“已通过 WCAG”或“零防坑问题”**。

---

## Stage 0：场景分流与旧站 DNA 自动体检

先确认是**全新建站**还是**旧站规范改造**：
- **若是改造旧站**：
  1. 立即运行内置提取脚本扫描目标仓库（严禁凭记忆猜旧站颜色与字体）：
     ```bash
     node ./skills/brand-vi-architect/scripts/extract-site-dna.mjs <项目根目录> --brand "<品牌名>" \
       --out-report ./vi-system/legacy-audit-report.md \
       --out-baseline ./vi-system/v0-baseline.json
     ```
  2. 向用户展示 **《旧站视觉资产与冲突诊断表》**（保留的核心主色/Logo vs 需清理的近似色碎片、混用字体、杂乱圆角与冲突旧文档），并告知可将 `v0-baseline.json` 直接导入 Stage 2 工作台对照选型。
- **若是新建网站**：直接进入 Stage 1 渐进式访谈。

---

## Stage 1：渐进式交互品牌访谈（Guided Brand Interview）

话术与选项库见 [brand-interview-playbook.md](./skills/brand-vi-architect/references/brand-interview-playbook.md) 与 [brand-voice-microcopy.md](./skills/brand-vi-architect/references/brand-voice-microcopy.md)。
**严禁一次性抛出长问卷！** 按 **2–3 轮、每轮 2–3 个带推荐项的选择题** 拿齐 6 维决策：
1. **业务模式与买家画像**（B2B 制造 / 展厅定制 / B2C 消费 / 科技 SaaS / 专业咨询）
2. **既有资产与隔离要求**（现成 Logo / 必留主色 Hex / 同公司姐妹站隔离）
3. **视觉性格、品牌声线与黑名单**（视觉方向 + 微文案声线 + 绝对禁用的设计元素）
4. **核心商业转化模块**（B2B 工程台账+MOQ、材质色卡、PDP+SKU、SaaS 定价、案例索引等）
5. **跨媒介范围**（`16:9 PPT` / `3:4` 社媒 / `9:16` 短视频 / `A4` 规格书）
6. **技术栈与多语种**（CSS / Tailwind v4 / WordPress `theme.json` / Next.js / 是否含暗色模式及阿语 RTL）

---

## Stage 2：交付 v7.0 真品牌试穿工作台（16 面板 · 74 方案）

结合 [industry-archetypes.md](./skills/brand-vi-architect/references/industry-archetypes.md)、[supergraphic-math-rules.md](./skills/brand-vi-architect/references/supergraphic-math-rules.md)、[brand-voice-microcopy.md](./skills/brand-vi-architect/references/brand-voice-microcopy.md) 与 [frontend-system-checklist.md](./skills/brand-vi-architect/references/frontend-system-checklist.md)，基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 生成行业定制版 **`vi-system/index.html`**（单文件零构建、双击即开）。

邀请用户在浏览器中完成：
1. 左侧输入真实品牌名、试穿自有主色 Hex（核验实时 WCAG 徽章）或上传 Logo；
2. 顶部切换 **`Desktop / 768px / 390px`**、**`Light / Dark`**、**`LTR / RTL`**、**`中 / EN`** 逐页检视；
3. 在每页底部审阅条标记「通过 / 需修改 / 不要 + 备注」，在第 16 面板导出 `brand-vi-handoff.json`（或直接复制交付指令发回）。

---

## Stage 3：确定性编译与全套标准资产冻结

收到用户回传的 `brand-vi-handoff.json`（或 `brand-vi-handoff.md` / 复制指令）后：

1. **归档旧冲突文档（改造旧站必做）**：将过时设计文档移入 `_backup_pre_vi/`，确保仓库仅存唯一真理源。
2. **运行确定性编译引擎**（零幻觉一键生成全部标准文件）：
   ```bash
   node ./skills/brand-vi-architect/scripts/compile-handoff.mjs brand-vi-handoff.json \
     --root . --out ./vi-system --stack all --sync-claude
   ```
   自动落盘以下 8+ 件生产资产：
   - **`DESIGN.md`**（兼容 Google Stitch / Claude Design / Cursor / Codex / Antigravity 的开放标准视觉规范，含实测 WCAG 2.2 对比度表、品牌声线、页面模式与 Do/Don't）
   - **`vi-system/BRAND_VI_SYSTEM.md`**（完整数学规则、16 面板锁定矩阵、逐页审阅记录与 P0/P1/P2 优先级台账）
   - **`vi-system/pages/_override-template.md`**（`Master + Page Overrides` 单页合法覆盖机制，防止活动页污染全局规范）
   - **`vi-system/tokens.dtcg.json`**（W3C Design Tokens Community Group 三层架构：`primitive` → `semantic.light/dark` → `component`）
   - **`vi-system/tokens.css`**（三层 CSS 变量 + `[data-theme="dark"]` + `[dir="rtl"]` 阿拉伯语连笔保护 + `prefers-reduced-motion` + 防坑基线）
   - **`vi-system/brand-book.html`**（确定性直出的单文件冻结品牌手册：亮/暗与 RTL 切换、WCAG 2.2 实测对比度表、内嵌 Logo 50%/75% 补偿、8 类 PPT 句型与一键复制 `DESIGN.md` / `tokens.css` / DTCG）
   - **技术栈适配器**：`vi-system/tailwind-theme.css`（Tailwind v4 `@theme`）与 `vi-system/wp-theme-tokens.json`（WordPress `theme.json` v3）
   - **站点专属防失忆 Skill**：`.agents/skills/<brand-slug>-vi-ui/SKILL.md`（内置 Stage 5 精修动词）
   - **认知层强制同步**：幂等写入目标仓库 `AGENTS.md`（及 `CLAUDE.md`），用 `<!-- BRAND-VI-ARCHITECT:START/END -->` 安全更新，绝不破坏已有规则。

---

## Stage 4：自动化硬门禁 + 真浏览器双视口验收（必跑）

严格按 [web-pitfall-checklist.md](./skills/brand-vi-architect/references/web-pitfall-checklist.md) 执行双重验货：

1. **运行本地零 LLM 自动化门禁（必跑，零报错方可过关）**：
   ```bash
   node ./skills/brand-vi-architect/scripts/audit-vi.mjs ./vi-system --tokens ./vi-system/tokens.dtcg.json --strict
   ```
   实测校验：WCAG 2.2 亮/暗全色对对比度、`0` `transition: all`、`0` `<summary>` 内嵌标题、`0` `<dialog>` 冗余 ARIA、`0` `[hidden]` 与内联 `display` 冲突、`prefers-reduced-motion`、内联 Favicon、反 AI 塑料味（霓虹渐变、圆角失控、Token 漂移）以及（加 `--wordpress` 时）内联 `<script>` 裸 `&&`。
2. **真浏览器双视口 + 双模实测**：
   - 桌面 `1440×900` 与手机 `390×844`（及 Light/Dark、RTL）满足 `scrollWidth <= innerWidth` 零横向溢出；
   - `0` Console Error、`0` PageError、`0` 裂图；
   - 真实点击验证全部核心交互，并目视复查截图确认无文字遮挡、无顶栏挤压、无大号数字异常折行。

---

## Stage 5：建站后全生命周期视觉治理（Steering Verbs）

定稿冻结并非终点。所有后续新页面开发与老页面迭代，均可直接调用写入站点专属 Skill 的 6 个标准动词：

- **`vi-audit`**：运行 `audit-vi.mjs` 并结合页面截图检查，抓出 Token 漂移、对比度退化与 AI 塑料味；
- **`vi-polish`**：不改信息架构，统一 8pt/4pt 间距节奏、字阶、聚焦环、悬浮对比度与慢阻尼动效；
- **`vi-quieter`**：面向 `Operate / Read` 页面（表格、表单、文章、后台）降噪收敛，剥离多余边框与装饰；
- **`vi-bolder`**：面向 `Persuade / Showcase` 页面（首页 Hero、专题页）在锁定色板内增强排印尺度对比与单组辅助图形张力；
- **`vi-override <page>`**：复制 `vi-system/pages/_override-template.md` 为特定营销页建立合法的局部覆盖契约，不破坏全局 `DESIGN.md`；
- **`vi-drift-check`**：发版前比对业务代码与 `vi-system/tokens.dtcg.json`，清除所有散落硬编码色值。
