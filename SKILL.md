---
name: brand-vi-architect
description: >-
  Full-loop Brand Visual Operating System & Interactive VI 2.0 Architect (v8.0)
  combining Oriental Ink-Wash & Shanshui aesthetics (宋韵水墨/千里青绿/富春浅绛/汝窑天青/青花/沉香,
  procedural SVG Shanshui mountains, dynamic brand vermilion chop seals, Xuan paper grain,
  vertical colophon) with an Infinite Non-Colliding OKLCH + APCA + WCAG 2.2 Color Engine,
  Logo/image auto-color extraction, sibling-site anti-collision CLI (--avoid), 16-panel
  live brand-fitting workbench (90+ options), deterministic DESIGN.md + W3C DTCG compiler,
  zero-LLM anti-slop audit gate, and Stage 5 steering verbs.
---

# Brand VI Architect v8.0 — 东方水墨山水 × 无限不撞色 OKLCH 品牌视觉操作系统

> **核心理念**：不要在没有视觉宪法前让 AI 直接写页面，也不要让不同客户的网站全部撞在同一套 6 个写死模板色上。v8.0 将 **东方水墨山水美学体系（宋韵留白 · 墨分五色 · 场/面/墨/界/骨/眼六槽 · 算法矢量远山 · 动态朱砂印章）** 与 **无限不撞色 OKLCH + APCA 参数化色彩引擎** 融为一体，强制执行 **「Stage 0 逆向体检 → Stage 1 渐进访谈 → Stage 2 真品牌试穿与不撞色推演 → Stage 3 确定性编译标准资产（`DESIGN.md` + W3C DTCG）→ Stage 4 自动化硬门禁验货 → Stage 5 全生命周期精修治理」** 六段式闭环。

---

## 何时触发本技能

- 用户准备**从零搭建新官网 / 品牌独立站 / 东方国风与新中式网站 / 落地页 / 应用界面**，需要确立唯一高级、绝不撞色的视觉识别（VI）与设计系统；
- 用户准备**改造、升级、规范化已有旧网站**，需要自动盘点旧站颜色/字体/圆角冲突并平滑收敛；
- 用户希望融入**中国古风、水墨留白、山水丹青、宋瓷传统色、竖排题跋、朱砂印章**等东方高级美学，同时彻底规避廉价红配金塑料感；
- 用户说：“先帮我定一下网站 VI / `DESIGN.md` / 设计系统”、“改造旧站前先统一风格”、“做一套不撞色的水墨山水或现代品牌规范”。

---

## 执行铁律（不可跳过）

1. **绝不盲写页面**：未完成 **Stage 1 交互式访谈** 并经用户在 **Stage 2 工作台** 拍板前，禁止直接输出最终定稿 VI 或盲写整站页面。
2. **严禁多人/多客户撞色（禁止沿用模板写死 6 色）**：
   - 在为任何真实客户生成 Stage 2 工作台之前，**禁止直接原封不动抄用固定演示 Hex**。必须先调用 [generate-palettes.mjs](./skills/brand-vi-architect/scripts/generate-palettes.mjs)（结合 `--seed "<品牌名>"`、`--style oriental|modern|mixed`、既有 `--primary` 主色以及 `--avoid` 姐妹站禁用色），或在工作台 OKLCH 工坊中按品牌种子/Logo 自动取色实时派生专属 6 套策略色板！
3. **真品牌试穿与东西方双轨选型（16 面板 · 90+ 方案）**：
   - 基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 交付定制工作台，覆盖 **4 大章 16 面板、90+ 套方案**，内置**宣纸微纤维质感开关、实时 OKLCH 滑块、Logo/意境图自动取色、算法矢量远山重绘与动态朱砂品牌刻印**：
     - 基础层：水墨传统色 (6) + 国际现代色 (6) + 无限不撞色 OKLCH 工坊 (`12+∞`) · 东西排印与竖排题跋 (8) · 算法山水/枯笔水墨/动态朱砂闲章/宋式窗棂与几何辅助图形 (9) · 卷轴双细线/玉角几何与慢阻尼动效 (7) · 东方诗意与现代品牌声线 (6)
     - 壳体与商业层：Header (6) · 首屏含水墨山水卷轴 Hero (7) · 商业模块与 PDP (5) · 表单含三步向导 (6) · 系统反馈/弹窗/双通道客服 (STD) · Footer (5)
     - 整页与跨媒介层：Post + GEO 直答盒与 E-E-A-T (5) · 404 (5) · Thank You (5) · 跨媒介四画幅与 PPT (4)
     - 审阅与直出层：第 16 面板（逐页结论、4 项关键决策、10 项 `P0/P1/P2` 范围、浏览器内直出 `DESIGN.md` / `tokens.css` / W3C DTCG / `handoff-v4` JSON）
4. **确定性编译 + 双重实测门禁（禁止口头宣称达标）**：
   - Stage 3 必须调用 [compile-handoff.mjs](./skills/brand-vi-architect/scripts/compile-handoff.mjs) 确定性产出 `DESIGN.md`、W3C DTCG（含 OKLCH 与六槽扩展）、`tokens.css`、`brand-book.html` 等资产；
   - Stage 4 必须运行 [audit-vi.mjs](./skills/brand-vi-architect/scripts/audit-vi.mjs) 实测 **WCAG 2.2 + APCA (Lc)** 对比度、Web 防坑项以及**反中西塑料味检查**（拦截蓝紫霓虹渐变 + 廉价红配金渐变）；未运行脚本实测前禁止宣称达标。

---

## Stage 0：场景分流、旧站体检与防撞色色板预生成

先确认是**全新建站**还是**旧站规范改造**：
- **若是改造旧站**：
  1. 立即运行内置提取脚本扫描目标仓库：
     ```bash
     node ./skills/brand-vi-architect/scripts/extract-site-dna.mjs <项目根目录> --brand "<品牌名>" \
       --out-report ./vi-system/legacy-audit-report.md \
       --out-baseline ./vi-system/v0-baseline.json
     ```
  2. 向用户展示 **《旧站视觉资产与冲突诊断表》**，并将识别出的保留主色传给下一步。
- **所有项目（含新建站与矩阵站群）必跑防撞色生成**：
  ```bash
  node ./skills/brand-vi-architect/scripts/generate-palettes.mjs \
    --seed "<品牌名>" --style oriental \
    --primary "<可选既有主色Hex>" --avoid "<可选兄弟站已用Hex逗号分隔>" \
    --out ./vi-system/palettes.json
  ```
  算法会在 OKLCH 感知均匀空间内以最小 ΔE 隔离所有 `--avoid` 色值，自动匹配最近中国传统色名，并确保亮/暗（宣纸底 / 松烟夜墨底）全套色对通过 WCAG 2.2 + APCA。

---

## Stage 1：渐进式交互品牌访谈（Guided Brand Interview）

话术与选项库见 [brand-interview-playbook.md](./skills/brand-vi-architect/references/brand-interview-playbook.md) 与 [brand-voice-microcopy.md](./skills/brand-vi-architect/references/brand-voice-microcopy.md)。
**严禁一次性抛出长问卷！** 按 **2–3 轮、每轮 2–3 个带推荐项的选择题** 拿齐 6 维决策：
1. **美学宇宙与气质**：东方水墨山水（宋韵水墨 / 千里青绿 / 富春浅绛 / 汝窑天青 / 青花 / 沉香）/ 国际现代（建筑 / 静奢 / 科技 / 工艺 / 出版）/ 东西融合；
2. **业务模式与买家画像**（东方茶器文旅 / B2B 制造 / 展厅定制 / B2C 消费 / 科技 SaaS / 专业咨询）；
3. **既有资产与防撞色隔离**（现成 Logo / 必留主色 Hex / 同公司姐妹站需 `--avoid` 隔离的色值）；
4. **品牌声线与黑名单**（含 V6 东方雅致诗意风 + 绝对禁用廉价红配金、蓝紫霓虹渐变等）；
5. **核心商业模块与跨媒介范围**（PDP/参数台账/材质色卡 + `16:9 PPT` / `3:4` / `9:16` / `A4`）；
6. **技术栈与多语种**（CSS / Tailwind v4 / WordPress `theme.json` / Dark Mode 松烟夜墨 / 阿语 RTL）。

---

## Stage 2：交付 v8.0 水墨山水 × OKLCH 真品牌试穿工作台（16 面板 · 90+ 方案）

结合 [industry-archetypes.md](./skills/brand-vi-architect/references/industry-archetypes.md)、[supergraphic-math-rules.md](./skills/brand-vi-architect/references/supergraphic-math-rules.md) 与 [brand-voice-microcopy.md](./skills/brand-vi-architect/references/brand-voice-microcopy.md)，基于 [interactive-vi-workbench.html](./skills/brand-vi-architect/templates/interactive-vi-workbench.html) 交付行业定制版 **`vi-system/index.html`**（单文件零构建、双击即开）。

邀请用户在浏览器中完成：
1. 在左侧输入真实品牌名（实时同步全站文字、动态重刻朱砂印章并更新山水算法种子）；
2. 在第 01 面板选择东方传统色/国际现代色，或点击 **「换一批专属不撞色」**、拖动 OKLCH 色相/彩度/和谐/宣纸冷暖滑块，或**直接上传 Logo / 山水意境图自动取色**；
3. 顶部切换 **`Desktop / 768px / 390px`**、**`宣纸纹`**、**`Light / Dark`**、**`LTR / RTL`**、**`中 / EN`** 逐页检视；
4. 在每页底部审阅条打标，并在第 16 面板导出 `brand-vi-handoff.json`（`handoff-v4`）。

---

## Stage 3：确定性编译与全套标准资产冻结

收到用户回传的 `brand-vi-handoff.json`（或 `brand-vi-handoff.md`）后：
1. **归档旧冲突文档（改造旧站必做）**：将过时设计文档移入 `_backup_pre_vi/`。
2. **运行确定性编译引擎**：
   ```bash
   node ./skills/brand-vi-architect/scripts/compile-handoff.mjs brand-vi-handoff.json \
     --root . --out ./vi-system --stack all --sync-claude
   ```
   自动落盘全套生产资产：
   - **`DESIGN.md`**（含东方六槽色表、OKLCH 锚点、WCAG 2.2 + APCA 双实测表、宣纸与山水规范、品牌声线与 Do/Don't）
   - **`vi-system/BRAND_VI_SYSTEM.md`** & **`vi-system/pages/_override-template.md`**
   - **`vi-system/tokens.dtcg.json`**（W3C DTCG 三层架构 + `sealEye` 眼色 + `$extensions.oklch` + `material` 宣纸/山水种子）
   - **`vi-system/tokens.css`**（含 `--color-eye`、`[data-paper="on"]` 宣纸微纤维、`.vi-colophon` 竖排题跋、`[data-theme="dark"]` 松烟夜墨、`[dir="rtl"]` 连笔保护、`prefers-reduced-motion`）
   - **`vi-system/brand-book.html`**（冻结单文件品牌手册：东方模式下自带算法远山卷轴封面与品牌朱砂方印、宣纸纹/亮暗/RTL 切换、OKLCH+WCAG+APCA 表与一键复制代码）
   - **技术栈适配器**：`vi-system/tailwind-theme.css` 与 `vi-system/wp-theme-tokens.json`
   - **站点专属防失忆 Skill**：`.agents/skills/<brand-slug>-vi-ui/SKILL.md`
   - **认知层强制同步**：幂等更新目标仓库 `AGENTS.md`（及 `CLAUDE.md`）。

---

## Stage 4：自动化硬门禁 + 真浏览器双视口验收（必跑）

1. **运行零 LLM 自动化门禁（零报错方可过关）**：
   ```bash
   node ./skills/brand-vi-architect/scripts/audit-vi.mjs ./vi-system --tokens ./vi-system/tokens.dtcg.json --strict
   ```
   实测校验：WCAG 2.2 + APCA 对比度、`0` `transition: all`、`0` `<summary>` 内嵌标题、`0` `<dialog>` 冗余 ARIA、`0` `[hidden]` 与内联 `display` 冲突、`prefers-reduced-motion`、内联 Favicon、反霓虹塑料味、**反廉价红配金古风塑料味**、圆角漂移与 Token 漂移。
2. **真浏览器双视口 + 双模实测**：桌面 `1440×900` 与手机 `390×844`（及 Light/Dark、RTL）零横向溢出、`0` Console Error、`0` 裂图，目视复查截图。

---

## Stage 5：建站后全生命周期视觉治理（Steering Verbs）

后续所有新页面开发与老页面迭代均可调用写入站点 Skill 的 6 个标准动词：
`vi-audit` · `vi-polish` · `vi-quieter` · `vi-bolder` · `vi-override <page>` · `vi-drift-check`。
