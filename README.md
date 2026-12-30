<div align="center">

# Brand VI Architect v8.0

**Evolution301 AI 建站基础设施 · 东方水墨山水美学 × 无限不撞色 OKLCH 品牌视觉操作系统（2/4）**

*墨分五色，千里江山；一品牌一色域，永不撞色 —— 写下第一行网站代码之前，用 20 分钟完成真品牌试穿、确定性标准编译与反 AI 味硬门禁*

**简体中文** · [English](./README.en.md)

[![Release](https://img.shields.io/github/v/release/evolution301/brand-vi-architect?style=flat-square&color=111827&label=版本)](https://github.com/evolution301/brand-vi-architect/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/evolution301/brand-vi-architect/ci.yml?style=flat-square&label=CI%20门禁)](https://github.com/evolution301/brand-vi-architect/actions)
[![Aesthetics](https://img.shields.io/badge/水墨山水%20×%20OKLCH-12%20双轨色板%20+%20无限不撞色引擎-b83227?style=flat-square)](#二v80-核心跃升东方水墨山水美学--无限不撞色-oklch-引擎)
[![Workbench](https://img.shields.io/badge/真品牌工作台-16%20面板%20·%2089%20方案%20+%20动态山水%2F印章-1f544a?style=flat-square)](#三实景样板图集v80-东方水墨与-oklch-试穿工作台)
[![Standards](https://img.shields.io/badge/标准互操作-DESIGN.md%20%7C%20W3C%20DTCG%20%7C%20OKLCH%2FAPCA%20%7C%20WP-26535e?style=flat-square)](#四零依赖确定性引擎从无限不撞色到硬门禁)
[![License](https://img.shields.io/badge/许可证-MIT-64748b?style=flat-square)](#开源协议)

[为什么先建视觉宪法](#一为什么新建网站或改造旧站之前必须先建立-vi-与设计系统) ·
[v8.0 两大核心跃升](#二v80-核心跃升东方水墨山水美学--无限不撞色-oklch-引擎) ·
[v8.0 实景图集](#三实景样板图集v80-东方水墨与-oklch-试穿工作台) ·
[零依赖确定性引擎](#四零依赖确定性引擎从无限不撞色到硬门禁) ·
[六阶段闭环](#五六阶段完整工作流stage-0--stage-5) ·
[快速安装](#六快速安装) ·
[四大金刚矩阵](#九evolution301-ai-建站四大金刚开源底座)

</div>

---

> **专为新建品牌官网、东方新中式/水墨山水品牌、多品牌站群隔离与旧站规范重构打造的全闭环 AI 视觉操作系统（100% Zero-Dependency）**：
> v8.0 在完整保留 6 套国际现代美学的基础上，重磅融合 **中国古代宋韵水墨山水美学** 与 **无限不撞色 OKLCH + APCA 色彩引擎**：
> - **东方水墨山水体系**：内置 46 种考据中国传统矿物与植物颜料色典、6 套博物馆级古风色板（宋韵水墨 / 千里青绿 / 富春浅绛 / 汝窑天青 / 青花黛蓝 / 徽墨古茶）、**场/面/墨/界/骨/眼** 六槽面积红线、零图片纯算法 **SVG 远山烟岚**、动态刻印真实品牌名的 **阴文/阳文朱砂闲章**、`writing-mode: vertical-rl` 古籍竖排题跋、可一键开关的纯 SVG 宣纸微纤维质感与「松烟夜墨」暗色模式；
> - **无限不撞色 OKLCH 色彩引擎**：彻底解决“只有 6 个固定预设、多客户容易撞色”的痛点 —— 基于品牌名确定性种子、参数滑杆（色相/彩度克制度/和谐模式/宣纸冷暖）与零依赖 `<canvas>` **上传 Logo/山水图自动取色**，按 `--avoid` 姐妹站色值距离约束（OKLab ΔE）实时推演无限套永不撞色的专属方案，并自动在 OKLCH 空间求解亮/暗双模 WCAG 2.2 + APCA 双对比度；
> - **确定性编译与防翻车门禁**：签字后一键零幻觉编译出 `DESIGN.md`、W3C DTCG 三层 `tokens.dtcg.json`（含 `$extensions.oklch` 与 `sealEye`）、`tokens.css`、单文件冻结品牌手册 `vi-system/brand-book.html`（内置山水卷轴封面与品牌刻印）、Tailwind v4 / WordPress `theme.json`、站点专属防失忆 Skill 与 `AGENTS.md / CLAUDE.md`，并配含 **反廉价红配金渐变** 在内的本地零 LLM 硬门禁。

![Brand VI Architect v8.0 宋韵水墨山水与无限不撞色 OKLCH 工作台总览](./docs/screenshots/01-overview-shanshui.png)

---

## 一、为什么新建网站或改造旧站之前，必须先建立 VI 与设计系统？

在 AI 辅助建站时代，生成一个单页只需要几分钟，但**让整站在 20 个页面、多个对话窗口、多个客户站群之间既保持克制高级，又绝不千站一面、不滑向廉价 AI 模板味**，依然是最稀缺的工程能力。

| 常见困境 | 直接让 AI 逐页写的隐患 | 使用 Brand VI Architect v8.0 的闭环解法 |
|---|---|---|
| **多客户/多站点严重撞色** | 只有少数固定预设，不同客户网站长成同一个配色，缺乏专属识别度 | **无限不撞色 OKLCH 引擎**：品牌名种子 + Logo/照片自动取色 + `--avoid` OKLab ΔE 排斥算法，一品牌一专属色域 |
| **中式审美沦为廉价年画风** | 一提“中国风”就堆满 `#FF0000` 大红配 `#FFD700` 刺眼黄渐变与重阴影 | **宋韵水墨六槽法则**：80% 宣纸/素绢留白 + 低彩度矿物青绿/赭石/天青 + ≤ 2% 朱砂印眼，并用 `ANTI_SLOP_CHINESE_CLICHE` 硬门禁拦截红配金俗套 |
| **视觉漂移与 AI 塑料味** | 每页一套配色、紫蓝霓虹渐变、杂乱圆角、暗色模式对比度崩坏 | 锁定唯一色板、字阶、卷轴/建筑几何与品牌声线，并用 `audit-vi.mjs` 实测 WCAG 2.2 + APCA 双对比度 |
| **规范与代码脱节 / 旧站失控** | 静态文档吃灰、LLM 手抄色值出错、旧站改版误伤既有品牌资产 | Stage 0 `extract-site-dna.mjs` 自动体检旧站，Stage 3 `compile-handoff.mjs` 确定性编译整套标准代码与防失忆 Skill |

---

## 二、v8.0 核心跃升：东方水墨山水美学 × 无限不撞色 OKLCH 引擎

### 1. 东方古风六槽同构体系（场 / 面 / 墨 / 界 / 骨 / 眼）
摒弃西方高饱和霓虹逻辑，严格遵循宋代院体画「计白当黑、墨分五色、朱砂点睛」的面积比例红线：
- **场（Canvas · 76–82%）**：宣纸白 `#FAF7F0` / 素绢米 / 烟雨青白，可选纯 SVG `feTurbulence` 宣纸微纤维质感（不透明度 ≤ 4.5%，顶栏一键开关）；
- **面（Surface）与界（Rule）**：次级绢面与 1px 淡墨界线，零厚重阴影；
- **墨（Ink）**：松烟浓墨主字与淡墨次字，拒绝刺眼纯黑 `#000000`；
- **骨（Brand · ~14%）**：源自中国传统矿物/植物颜料（石绿、赭石、天青、苏麻离青、沉香褐），支持任意 OKLCH 自定义推导；
- **眼（Seal Eye · ≤ 2–4%）**：朱砂 `#B83227` / 印泥红点睛，仅用于品牌闲章、微标签与核心强调按钮（`.btn--eye`）。

### 2. 双轨 12 套严选色板 + 无限不撞色 OKLCH 工坊
| 东方水墨山水轨（V7–V12 · 6 套） | 国际现代美学轨（V1–V6 · 6 套） | 无限专属推演（`S1`–`S6` × ∞） |
|---|---|---|
| **V7 宋韵水墨**（宣纸白 × 松烟墨 × 朱砂）<br>**V8 千里青绿**（石绿 × 宣纸 × 印泥朱）<br>**V9 富春浅绛**（赭石 × 熟宣 × 花青）<br>**V10 汝窑天青**（雨过天青 × 素白 × 朱砂）<br>**V11 青花黛蓝**（景德青花 × 瓷白 × 釉里红）<br>**V12 徽墨古茶**（沉香漆褐 × 古纸 × 印泥） | **V1 建筑矿物绿**<br>**V2 温润静奢黑白**<br>**V3 现代科技松青**<br>**V4 砂岩赤陶工艺**<br>**V5 深海学院蓝**<br>**V6 典雅勃艮第酒红** | • 输入品牌名自动派生 6 套不撞色策略<br>• 点击「换一批专属不撞色」无限翻新<br>• **上传 Logo / 山水画自动提取主色**<br>• Hue / Chroma / 和谐模式 / 宣纸冷暖滑杆<br>• CLI `--avoid` 数学隔离姐妹站色域 |

---

## 三、实景样板图集（v8.0 东方水墨与 OKLCH 试穿工作台）

仓库内置纯单文件零构建演示页 [`demo/index.html`](./demo/index.html)（下载即可双击打开）。包含 **4 大章、16 面板、89 套专业结构方案**，左侧内置**真品牌实时试穿坞**（输入品牌名实时刻印朱砂闲章、自定义主色/点睛眼色），顶栏支持 **`Desktop / 768px / 390px`、`宣纸纹`、`Light / Dark`、`LTR / RTL`、`中 / EN`** 实时联动：

### 1. 无限不撞色 OKLCH 工坊、6 槽色卡与 WCAG + APCA 双指标
点击「换一批专属不撞色」或上传品牌 Logo/参考图，即时推演 6 套策略色板（自动标注最接近的中国传统色名），并在 OKLCH 空间精准求解 WCAG 2.2 AA/AAA 与 APCA `Lc` 双重可读性指标。

![无限不撞色 OKLCH 色彩工坊与东方六槽色卡](./docs/screenshots/02-oklch-infinite-studio.png)

### 2. 宋韵排印声线、古籍竖排题跋与动态品牌刻印（8 字体 + 6 声线）
新增 **V7 宋韵古籍宋体** 与 **V8 水墨题跋书画体**，支持 `writing-mode: vertical-rl` 竖排题跋落款、`65ch` 舒适行宽、`tabular-nums` 等宽数字及中/英/阿语 RTL 同屏混排校验，并新增 **V6 东方雅致诗意风** 品牌微文案体系。

![宋韵排印、古籍竖排题跋与动态品牌印章](./docs/screenshots/03-typography-colophon.png)

### 3. 零图片纯算法 SVG 远山烟岚、飞白枯笔与朱砂闲章（9 套辅助图形）
内置 4 套纯矢量东方辅助图形（千里远山烟岚 / 飞白枯笔水墨 / 阴文阳文动态品牌闲章 / 宋式冰裂窗棂）与 5 套现代建筑图形；支持一键「换一幅山峦」重绘马远「一角半边」构图，以及上传 Logo 自动提取主色与 `<48px` 75% 光学补偿。

![纯算法 SVG 远山烟岚辅助图形与 Logo 小尺寸补偿](./docs/screenshots/04-supergraphic-shanshui.png)

### 4. V7 东方水墨山水卷轴首屏（亮色宣纸 × 暗色「松烟夜墨」双态）
新增第 7 套 **水墨山水卷轴首屏**：算法生成四层远近烟岚、浅墨旭日/明月、竖排诗意题跋、品牌朱砂方印与 `.btn--eye` 朱砂强调钮；切换至 Dark 模式后呈现低眩光、无霓虹污染的「**松烟夜墨**」夜间画境。

![汝窑天青亮色水墨山水卷轴首屏](./docs/screenshots/05-hero-shanshui-scroll.png)

![松烟夜墨暗色模式水墨山水卷轴首屏](./docs/screenshots/07-dark-night-ink-shanshui.png)

### 5. 宋式卷轴双细线、朱砂点睛钮与水墨慢阻尼动效对比器（7 套几何）
新增 **V6 宋式卷轴双细线** 与 **V7 温润玉角 6px** 几何体系，清晰区分主骨钮（`--brand`）与朱砂点睛钮（`--eye`），内置基于 CSS Container Query Units（`100cqi`）的水墨慢阻尼 vs 廉价弹跳动效对比器。

![徽墨古茶、宋式卷轴双细线、朱砂点睛钮与全轨动效对比器](./docs/screenshots/06-motion-scroll-buttons.png)

### 6. 390px 手机真视口模拟、暗色商业 PDP 骨架与跨媒介四画幅联动
顶栏一键收缩为 `768px / 390px` 真实容器查询视口检验移动端山水留白；暗色「松烟夜墨」同样适配高密度 B2B 参数台账与商业 PDP 骨架；第 15 面板将当前色板、字体与品牌名实时映射至 `16:9` PPT、`A4` 规格书、`3:4` 社媒图与 `9:16` 短视频封面。

![青花黛蓝 390px 手机真视口模拟实景](./docs/screenshots/08-mobile-390-simulator.png)

![千里青绿暗色模式与 B2B 工程参数台账 PDP 骨架](./docs/screenshots/09-dark-commercial-pdp.png)

![富春浅绛跨媒介四画幅实时联动预览](./docs/screenshots/10-cross-media-4ratio.png)

### 7. 第 16 面板：逐页签字与浏览器直出 `handoff-v4` / `DESIGN.md` / OKLCH DTCG
每页底部审阅条同步点亮侧栏状态点；第 16 面板实时编译预览并一键导出 `brand-vi-handoff.md`、标准 **`DESIGN.md`**、含 `--color-eye` 与 `[data-paper="on"]` 的 **`tokens.css`**、含 `$extensions.oklch` 的 W3C **`tokens.dtcg.json`** 与跨电脑续审 `brand-vi-handoff.json`。

![第 16 面板审阅定稿与 DESIGN.md 及 DTCG 实时编译预览](./docs/screenshots/11-signoff-export-v4.png)

---

## 四、零依赖确定性引擎（从无限不撞色到硬门禁）

v8.0 在 `skills/brand-vi-architect/scripts/` 下内置一套 **100% 零第三方依赖（纯 Node.js 22 ESM）** 的工程引擎，彻底消除“多客户撞色”、“靠大模型手抄色值”和“口头宣称合规”：

| 脚本 | 对应阶段 | 核心能力与命令示例 |
|---|---|---|
| [`generate-palettes.mjs`](./skills/brand-vi-architect/scripts/generate-palettes.mjs) *(v8.0 新增)* | **Stage 1/2 无限不撞色推演** | 基于品牌名种子在 OKLCH 空间合成 6 套专属不撞色方案（支持 `oriental / modern / mixed`），用 `--avoid` 按 OKLab ΔE 数学隔离已用客户/姐妹站主色，自动匹配最接近的中国传统色并输出 WCAG 2.2 + APCA 双指标<br>`node skills/brand-vi-architect/scripts/generate-palettes.mjs --seed "云溪茶舍" --style oriental --avoid "#3D473C,#0F766E"` |
| [`extract-site-dna.mjs`](./skills/brand-vi-architect/scripts/extract-site-dna.mjs) | **Stage 0 旧站体检** | 扫描旧站 CSS/HTML/PHP，聚类近似色碎片、盘点混用字体与杂乱圆角，输出冲突诊断表与可导入工作台的 `v0-baseline.json`<br>`node skills/brand-vi-architect/scripts/extract-site-dna.mjs ./my-site --brand "云溪雅集" --out-report ./legacy-audit.md --out-baseline ./v0-baseline.json` |
| [`compile-handoff.mjs`](./skills/brand-vi-architect/scripts/compile-handoff.mjs) | **Stage 3 确定性编译** | 消费 `brand-vi-handoff.json`（兼容 v3 & v4），一键产出 **`DESIGN.md`**、`BRAND_VI_SYSTEM.md`、W3C **`tokens.dtcg.json`**（含 `$extensions.oklch`、`sealEye`、`material`）、`tokens.css`（含 `--color-eye`、`[data-paper="on"]`、`.vi-colophon`、阿语 RTL 保护）、带**算法山水卷轴封面与品牌印章**的单文件冻结手册 **`vi-system/brand-book.html`**、Tailwind v4 / WP `theme.json`、专属 Skill 与幂等 `AGENTS.md`/`CLAUDE.md`<br>`node skills/brand-vi-architect/scripts/compile-handoff.mjs brand-vi-handoff.json --root . --stack all --sync-claude` |
| [`audit-vi.mjs`](./skills/brand-vi-architect/scripts/audit-vi.mjs) | **Stage 4/5 硬门禁** | 零 LLM 本地扫描：WCAG 2.2 + APCA `Lc` 双重实测、反 AI 塑料味（霓虹渐变/圆角失控/Token 漂移）、**反廉价红配金中式俗套 (`ANTI_SLOP_CHINESE_CLICHE`)**、现代前端防坑（`transition: all`、`<summary>` 嵌套标题、`<dialog>` 冗余 ARIA、`[hidden]` 与内联 `display` 冲突、`prefers-reduced-motion`、WP 裸 `&&`）<br>`node skills/brand-vi-architect/scripts/audit-vi.mjs ./vi-system --tokens ./vi-system/tokens.dtcg.json --strict` |
| [`sync-repo.mjs`](./skills/brand-vi-architect/scripts/sync-repo.mjs) & [`test-suite.mjs`](./skills/brand-vi-architect/scripts/test-suite.mjs) | **仓库自检 CI** | 单源同步根 `SKILL.md` 与 `demo/index.html`（`--check` 接入 CI），并用 Node 原生测试校验全部 12 套亮/暗色板、46 传统色、OKLCH 碰撞逃逸、山水 SVG/印章、v4 编译器与门禁（9/9 回归用例）<br>`node --test skills/brand-vi-architect/scripts/test-suite.mjs` |

---

## 五、六阶段完整工作流（Stage 0 → Stage 5）

```text
Stage 0 · 场景分流与旧站 DNA 自动体检
   旧站运行 extract-site-dna.mjs 产出《冲突诊断表》与 V0 基线；新站直入访谈
        ↓
Stage 1 · 渐进式访谈（2 轮选择题）+ 无限不撞色预推演
   厘清东方水墨 / 国际现代方向、姐妹站防撞色 (--avoid)、品牌声线、商业组件与技术栈
        ↓
Stage 2 · v8.0 真品牌水墨 × OKLCH 试穿工作台（16 面板 · 89 方案）
   单文件双击打开，输入品牌名自动刻印朱砂印章，玩转 OKLCH 换一批/上传 Logo 取色、宣纸纹、松烟夜墨与 390px 模拟并签字
        ↓
Stage 3 · 确定性编译冻结标准资产（handoff-v4）
   compile-handoff.mjs 一键生成 DESIGN.md + W3C DTCG (OKLCH) + tokens.css + 山水版 brand-book.html + Tailwind/WP + 专属 Skill + AGENTS.md
        ↓
Stage 4 · 本地硬门禁（WCAG + APCA + 反红配金俗套）+ 真浏览器双视口验收
   audit-vi.mjs --strict 零报错 + 1440×900 / 390×844 零溢出零裂图目视复核
        ↓
Stage 5 · 建站后全生命周期视觉治理
   通过站点专属 Skill 随时调用 vi-audit / vi-polish / vi-quieter / vi-bolder / vi-override / vi-drift-check
```

---

## 六、快速安装

### 方式一：命令行一键安装（推荐）
```bash
npx skills add evolution301/brand-vi-architect
```

### 方式二：克隆仓库手动配置（已安装旧版执行 `git pull` 即可升级到 v8.0）
```bash
git clone https://github.com/evolution301/brand-vi-architect.git
```
将 `skills/brand-vi-architect` 目录复制到所用 AI 工具（Antigravity / Claude Code / Codex / Cursor / Windsurf 等）的技能目录：
- **本机全局生效**：`~/.agents/skills/brand-vi-architect/`
- **单项目团队共享**：`<项目根目录>/.agents/skills/brand-vi-architect/`

---

## 七、常用 AI 指令模板（直接复制使用）

### 场景一：打造东方水墨山水风新品牌官网（防多客户撞色）
> 请调用 `brand-vi-architect` 技能。我要做一个带有宋韵水墨、东方山水意境的新品牌官网，请先通过两轮访谈确认定位，再用 `generate-palettes.mjs --style oriental` 为我的品牌名生成 6 套不撞色 OKLCH 方案（避开已有站主色），并交付 v8.0 交互式工作台供我实景试穿与签字。

### 场景二：上传已有 Logo / 山水参考图推导整站视觉系统
> 请调用 `brand-vi-architect` 技能。我已准备好品牌 Logo 和意境参考图，请先交付 v8.0 工作台让我上传 Logo 自动提取主色并调节 OKLCH 彩度与宣纸质感，待我签字导出 `brand-vi-handoff.json` 后执行确定性编译。

### 场景三：旧站规范重构（带 Stage 0 逆向体检）
> 请调用 `brand-vi-architect` 技能。请先运行 `extract-site-dna.mjs` 扫描当前仓库样式、字体与图标资产，给出《旧站视觉资产与冲突诊断表》和 `v0-baseline.json`，再结合访谈定制 v8.0 选型工作台。

### 场景四：选型签字后确定性编译冻结（Stage 3 + Stage 4）
> 我已将导出的 `brand-vi-handoff.json` 放入项目根目录，请运行 `compile-handoff.mjs --root . --stack all --sync-claude` 完成 Stage 3 冻结（生成 `DESIGN.md`、OKLCH 版 W3C DTCG、带山水封面的 `brand-book.html`、站点专属 Skill 与 `AGENTS.md` / `CLAUDE.md`），再运行 `audit-vi.mjs --strict` 验证过关。

---

## 八、仓库目录一览

```text
brand-vi-architect/
├── .github/workflows/ci.yml                     # CI：单源同步 + 9项单测 + 严格门禁 + OKLCH CLI 冒烟
├── README.md                                    # 中文旗舰文档（本文件）
├── README.en.md                                 # 英文旗舰文档（English Edition）
├── SKILL.md                                     # 由单源自动同步的根目录入口
├── demo/
│   └── index.html                               # v8.0 16 面板水墨山水 × OKLCH 工作台（双击即开）
├── docs/screenshots/                            # 11 张 v8.0 2× 高清实景截图（含宣纸/夜墨/OKLCH/390px）
└── skills/brand-vi-architect/
    ├── SKILL.md                                 # v8.0 Stage 0–5 完整执行规范（唯一真源）
    ├── references/
    │   ├── brand-interview-playbook.md          # 渐进式品牌访谈剧本（含东方/国际审美与防撞色）
    │   ├── brand-voice-microcopy.md             # 6 大品牌声线（含东方雅致诗意风）与微文案规范
    │   ├── frontend-system-checklist.md         # 专业前端设计系统 12 维清单
    │   ├── industry-archetypes.md               # 6 大行业脱敏视觉原型库（含东方美学/茶器/文旅）
    │   ├── supergraphic-math-rules.md           # Logo 网格、算法山水留白与朱砂印章数学铁律
    │   └── web-pitfall-checklist.md             # 现代前端、APCA 与反廉价红配金防坑清单
    ├── scripts/
    │   ├── lib/color-math.mjs                   # 零依赖 OKLCH/OKLab/APCA/WCAG 求解与防撞色引擎
    │   ├── lib/traditional-colors.mjs           # 46 种考据中国传统颜料色典 + 6 套水墨山水色板
    │   ├── lib/shanshui-svg.mjs                 # 零图片纯算法 SVG 远山烟岚与动态品牌朱砂印章生成器
    │   ├── lib/presets.mjs                      # 12 双轨色板、8 排印、9 辅助图形、7 几何与 6 声线真源
    │   ├── generate-palettes.mjs                # v8.0 无限不撞色 OKLCH 配色生成 CLI（支持 --avoid）
    │   ├── compile-handoff.mjs                  # Stage 3 确定性编译器（handoff-v4 → 全套标准资产）
    │   ├── audit-vi.mjs                         # Stage 4/5 零 LLM 硬门禁（WCAG + APCA + 反红配金）
    │   ├── extract-site-dna.mjs                 # Stage 0 旧站 DNA 逆向体检与 V0 基线提取器
    │   ├── sync-repo.mjs                        # 双入口单源自动同步与漂移检查
    │   └── test-suite.mjs                       # Node 原生零依赖自动化回归测试套件（9/9）
    └── templates/
        └── interactive-vi-workbench.html        # v8.0 16 面板水墨山水 × OKLCH 工作台母版
```

---

## 九、Evolution301 AI 建站「四大金刚」开源底座

`brand-vi-architect` 是 **[Evolution301](https://github.com/evolution301)** 开源 AI 建站基础设施套件的 **第 2 块拼图**，从服务器安全底座、品牌视觉系统、双 100 缓存到语义多语言全链路打通：

| 环节 | 开源项目 | 解决的核心问题 |
|---|---|---|
| **1. 服务器与安全底座** | **[wp-vps-migration-kit](https://github.com/evolution301/wp-vps-migration-kit)** | 一键 VPS 装机、无损 S2S 迁站、一机多站隔离、直连 WP-Cron 与 5 层服务器纵深安全基线 |
| **2. 品牌视觉与设计系统** | **[brand-vi-architect](https://github.com/evolution301/brand-vi-architect)**（本仓库） | 东方水墨山水美学、无限不撞色 OKLCH/APCA 引擎、真品牌试穿工作台、`DESIGN.md` + W3C DTCG 编译与硬门禁 |
| **3. 整页缓存与双 100 加速** | **[EvolutionCache](https://github.com/evolution301/EvolutionCache)** | 零拷贝整页缓存、AVIF/WebP 转码、3 档稳妥兜底与 AI 自主排障自愈，冲击 PageSpeed 双 100 |
| **4. AI 原生语义多语言** | **[EvolutionTranslate](https://github.com/evolution301/EvolutionTranslate)** | 前台 0 SQL 编译态快照、`<b1>/<a1>` 整句语序重排、95% 收录门禁与全系 AI Agent 零 API 费接管 |

---

## 开源协议

基于 [MIT License](./LICENSE) 开源，由 **[Evolution301](https://github.com/evolution301)** 维护，欢迎自由使用、二次定制与团队共享。
