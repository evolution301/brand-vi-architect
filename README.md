<div align="center">

# Brand VI Architect v8.0

**Evolution301 AI 建站基础设施 · 无限不撞色 OKLCH × 国际现代 / 东方水墨按需双轨品牌视觉操作系统（2/4）**

*写下第一行网站代码之前，用 20 分钟完成真品牌试穿、无限不撞色推演、确定性标准编译与反 AI 味硬门禁 —— 山水归山水，现代归现代，严禁跨行业乱套背景*

**简体中文** · [English](./README.en.md)

[![Release](https://img.shields.io/github/v/release/evolution301/brand-vi-architect?style=flat-square&color=111827&label=版本)](https://github.com/evolution301/brand-vi-architect/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/evolution301/brand-vi-architect/ci.yml?style=flat-square&label=CI%20门禁)](https://github.com/evolution301/brand-vi-architect/actions)
[![ColorEngine](https://img.shields.io/badge/OKLCH%20无限不撞色-12%20双轨色板%20+%20Logo取色%20+%20APCA-3d473c?style=flat-square)](#二v80-两大核心能力无限不撞色-oklch--按需东方水墨双轨)
[![Workbench](https://img.shields.io/badge/真品牌工作台-16%20面板%20·%2089%20方案%20·%20默认无纹理-1f544a?style=flat-square)](#三实景样板图集默认通用现代轨--按需东方水墨轨)
[![Standards](https://img.shields.io/badge/标准互操作-DESIGN.md%20%7C%20W3C%20DTCG%20%7C%20Tailwind%20%7C%20WP-1e3a5f?style=flat-square)](#四零依赖确定性引擎从无限不撞色到硬门禁)
[![License](https://img.shields.io/badge/许可证-MIT-64748b?style=flat-square)](#开源协议)

[为什么先建视觉宪法](#一为什么新建网站或改造旧站之前必须先建立-vi-与设计系统) ·
[v8.0 两大核心能力](#二v80-两大核心能力无限不撞色-oklch--按需东方水墨双轨) ·
[v8.0 实景图集](#三实景样板图集默认通用现代轨--按需东方水墨轨) ·
[零依赖确定性引擎](#四零依赖确定性引擎从无限不撞色到硬门禁) ·
[六阶段闭环](#五六阶段完整工作流stage-0--stage-5) ·
[快速安装](#六快速安装) ·
[四大金刚矩阵](#九evolution301-ai-建站四大金刚开源底座)

</div>

---

> **专为全行业新建品牌官网、多品牌站群隔离、旧站规范重构及东方新中式/水墨山水品牌打造的全闭环 AI 视觉操作系统（100% Zero-Dependency）**：
> - **干净通用的现代默认基线（默认零装饰背景、零强加纹理）**：打开即呈现纯净无纹理的建筑级画布（`data-paper="off"`），完美适配 B2B 工业、SaaS、医疗、建筑、时尚、消费品等一切行业；绝不把山水背景图、宣纸纹或红印章强加给不搭的行业；
> - **无限不撞色 OKLCH + APCA 色彩引擎**：彻底解决“只有固定 6 个预设、多客户容易撞色”的痛点 —— 基于品牌名种子、参数滑杆（色相/彩度/和谐/画布冷暖）与零依赖 `<canvas>` **上传 Logo/参考图自动取色**，按 `--avoid` 姐妹站 OKLab ΔE 距离约束实时推演无限套专属方案，自动求解亮/暗双模 WCAG 2.2 + APCA 双指标；
> - **按需选配的东方水墨山水拓展轨（Strict Opt-In）**：仅当茶器、文旅、康养、国风高定或用户明确需要中国古风时，一键开启 46 种考据传统矿物颜料、6 套博物馆级水墨色板、零图片纯算法 **SVG 远山烟岚**、动态刻印真实品牌名的 **阴文/阳文朱砂闲章**、`writing-mode: vertical-rl` 竖排题跋、可选宣纸微纤维质感与「松烟夜墨」暗色模式；
> - **确定性编译与硬门禁**：签字后零幻觉一键编译 `DESIGN.md`、W3C DTCG 三层 `tokens.dtcg.json`、`tokens.css`、单文件冻结手册 `vi-system/brand-book.html`（现代项目保持极简无背景图；东方项目才注入山水封面与宣纸开关）、Tailwind v4 / WordPress `theme.json`、专属防失忆 Skill 与 `AGENTS.md / CLAUDE.md`，并配本地零 LLM 门禁（同时拦截蓝紫霓虹 AI 味与廉价红配金中式俗套）。

![Brand VI Architect v8.0 干净现代默认工作台与无限不撞色 OKLCH 工坊](./docs/screenshots/01-overview-clean-default.png)

---

## 一、为什么新建网站或改造旧站之前，必须先建立 VI 与设计系统？

在 AI 辅助建站时代，生成一个单页只需要几分钟，但**让整站在 20 个页面、多个对话窗口、多个客户站群之间既高度契合行业气质，又绝不撞色、不漂移、不乱堆装饰**，依然是最稀缺的工程能力。

| 常见困境 | 直接让 AI 逐页写的隐患 | 使用 Brand VI Architect v8.0 的闭环解法 |
|---|---|---|
| **多客户/多站点严重撞色** | 只有少数写死预设，不同客户网站长成同一个配色 | **无限不撞色 OKLCH 引擎**：品牌名种子 + Logo/图片自动取色 + `--avoid` OKLab ΔE 排斥算法，一品牌一专属色域 |
| **风格错配与乱加装饰背景** | 科技/工业站被套上多余纹理或国风背景；中式站又沦为 `#FF0000` 红配金俗套 | **山水归山水、现代归现代（按需双轨）**：默认纯净无纹理现代画布；东方水墨与宣纸严格按需选配，并用 `ANTI_SLOP_CHINESE_CLICHE` 拦截红配金 |
| **视觉漂移与 AI 塑料味** | 每页一套配色、紫蓝霓虹渐变、杂乱圆角、暗色模式对比度崩坏 | 锁定唯一色板、字阶、几何与品牌声线，并用 `audit-vi.mjs` 实测 WCAG 2.2 + APCA 双对比度 |
| **规范与代码脱节 / 旧站失控** | 静态文档吃灰、LLM 手抄色值出错、旧站改版误伤既有品牌资产 | Stage 0 `extract-site-dna.mjs` 自动体检旧站，Stage 3 `compile-handoff.mjs` 确定性编译整套标准代码与防失忆 Skill |

---

## 二、v8.0 两大核心能力：无限不撞色 OKLCH × 按需东方水墨双轨

### 1. 无限不撞色 OKLCH + APCA 色彩引擎（全行业通用）
- **品牌种子确定性推演**：输入任意品牌名即可实时派生 6 套风格迥异且互不碰撞的策略方案（`S1`–`S6`），点击「换一批专属不撞色」无限翻新；
- **零依赖 Logo / 参考图自动取色**：纯浏览器 `<canvas>` 色彩聚类，上传品牌 Logo 或参考图即可提取主色并一键推演亮/暗双模；
- **姐妹站/多客户数学防撞色（`--avoid`）**：CLI 支持传入已有站点或老客户主色列表，在 OKLab 空间按最小 ΔE 严格排斥，保证亮/暗双模 100% 达标 WCAG 2.2 + APCA。

### 2. 双轨 12 套严选色板（现代默认轨 + 东方按需轨）
| 国际现代美学轨（V1–V6 · 默认轨 · 零纹理背景） | 东方古风 · 水墨山水轨（V7–V12 · 按需选配） | 严格隔离机制（Zero Leakage） |
|---|---|---|
| **V1 建筑矿物绿**<br>**V2 温润静奢黑白**<br>**V3 现代科技松青**<br>**V4 砂岩赤陶工艺**<br>**V5 深海学院蓝**<br>**V6 典雅勃艮第酒红** | **V7 宋韵水墨**（宣纸白 × 松烟墨 × 朱砂）<br>**V8 千里青绿**（石绿 × 宣纸 × 印泥朱）<br>**V9 富春浅绛**（赭石 × 熟宣 × 花青）<br>**V10 汝窑天青**（雨过天青 × 素白 × 朱砂）<br>**V11 青花黛蓝**（景德青花 × 瓷白 × 釉里红）<br>**V12 徽墨古茶**（沉香漆褐 × 古纸 × 印泥） | • 现代轨默认**隐藏**山水横幅、竖排题跋、红印章与宣纸纹<br>• 编译现代项目时，`tokens.css` 零噪点 SVG，`brand-book.html` 零山水封面与宣纸按钮<br>• 仅当选择东方轨或对应模块时按需呈现，绝不跨行业串味 |

---

## 三、实景样板图集（默认通用现代轨 + 按需东方水墨轨）

仓库内置纯单文件零构建演示页 [`demo/index.html`](./demo/index.html)（下载即可双击打开），包含 **4 大章、16 面板、89 套结构方案**，顶栏支持 **`Desktop / 768px / 390px`、`宣纸纹（默认关）`、`Light / Dark`、`LTR / RTL`、`中 / EN`** 实时联动：

### A · 全行业通用现代基线 & 无限不撞色 OKLCH 工坊

#### 1. 无限不撞色 OKLCH 工坊 + 6 槽色卡与 WCAG/APCA 实测
输入真实品牌名（如 `KRONOS`），一键切换「换一批专属不撞色」或上传 Logo 自动提取主色，所有色卡实时标注 Hex、OKLCH、WCAG 2.2 与 APCA `Lc`，全程干净无多余背景纹理。

![通用现代 OKLCH 无限不撞色工坊与六槽色卡](./docs/screenshots/02-oklch-infinite-studio.png)

#### 2. 暗色商业 PDP 骨架、390px 手机真视口模拟与跨媒介四画幅
现代科技暗色模式下的 B2B 工程参数台账与 MOQ 阶梯、学院深海蓝 390px 容器查询真手机视口模拟、以及 `16:9 PPT / A4 规格书 / 3:4 社媒 / 9:16 封面` 跨媒介四画幅同步预览。

![现代科技暗色模式 B2B 工程参数台账 PDP](./docs/screenshots/08-dark-commercial-pdp.png)

![学院深海蓝 390px 手机真视口模拟实景](./docs/screenshots/09-mobile-390-simulator.png)

![砂岩赤陶跨媒介四画幅联动预览](./docs/screenshots/10-cross-media-4ratio.png)

#### 3. 第 16 面板：审阅定稿与纯净无冗余的 `DESIGN.md` / DTCG 实时编译
现代项目导出的 `DESIGN.md`、`tokens.css` 与 `tokens.dtcg.json` 明确标注 `data-paper="off", zero background textures`，绝不夹带任何无关的山水/宣纸代码。

![第 16 面板现代项目审阅定稿与 DESIGN.md 实时预览](./docs/screenshots/11-signoff-export-v4.png)

---

### B · 按需选配的东方水墨山水拓展轨（仅在需要中国古风时一键启用）

#### 4. 一键切换东方古风色板（V7–V12）：解锁算法远山、动态品牌印章与可选宣纸纹
仅在点选东方古风色板（如 `V7 宋韵水墨` / `V8 千里青绿`）或切换东方 OKLCH 时，才会呈现东方水墨意境条、46 种传统色匹配、动态刻印真实品牌名的朱砂闲章与「场/面/墨/界/骨/眼」六槽体系；切回现代色板立即自动隐藏。

![按需启用的东方宋韵水墨色板与算法远山预览](./docs/screenshots/03-optin-shanshui-palette.png)

#### 5. 按需选配：宋韵古籍排印 + 竖排题跋（V7/V8）& 算法远山辅助图形（V6–V9）
选用 `V7 宋韵古籍宋体` / `V8 水墨题跋书画` 时展示 `writing-mode: vertical-rl` 竖排落款；第 03 面板提供 4 套纯矢量东方辅助图形（千里远山烟岚 / 飞白枯笔 / 阴文阳文双印 / 宋式冰裂窗棂），零外部图片。

![按需启用的宋韵古籍排印与竖排题跋](./docs/screenshots/04-typography-colophon.png)

![按需启用的纯算法 SVG 千里远山辅助图形](./docs/screenshots/05-supergraphic-shanshui.png)

#### 6. 按需选配：V7 东方水墨山水卷轴首屏（亮色宣纸 × 暗色「松烟夜墨」双态）
专为茶器、书院、文旅、中式高定打造的 V7 水墨山水卷轴首屏，支持亮色宣纸与低眩光「松烟夜墨」暗色画境。

![按需启用的汝窑天青亮色山水卷轴首屏](./docs/screenshots/06-hero-shanshui-scroll.png)

![按需启用的松烟夜墨暗色山水卷轴首屏](./docs/screenshots/07-dark-night-ink-shanshui.png)

---

## 四、零依赖确定性引擎（从无限不撞色到硬门禁）

v8.0 在 `skills/brand-vi-architect/scripts/` 下内置一套 **100% 零第三方依赖（纯 Node.js 22 ESM）** 的工程引擎：

| 脚本 | 对应阶段 | 核心能力与命令示例 |
|---|---|---|
| [`generate-palettes.mjs`](./skills/brand-vi-architect/scripts/generate-palettes.mjs) *(v8.0 新增)* | **Stage 1/2 无限不撞色推演** | 基于品牌名种子在 OKLCH 空间合成 6 套专属不撞色方案（默认 `--style modern`，按需可选 `oriental / mixed`），用 `--avoid` 按 OKLab ΔE 数学隔离已用客户/姐妹站主色并校验 WCAG 2.2 + APCA<br>`node skills/brand-vi-architect/scripts/generate-palettes.mjs --seed "Kronos Robotics" --avoid "#3D473C,#0F766E"`<br>`node skills/brand-vi-architect/scripts/generate-palettes.mjs --seed "云溪茶舍" --style oriental --avoid "#3D473C"` |
| [`extract-site-dna.mjs`](./skills/brand-vi-architect/scripts/extract-site-dna.mjs) | **Stage 0 旧站体检** | 扫描旧站 CSS/HTML/PHP，聚类近似色碎片、盘点混用字体与杂乱圆角，输出冲突诊断表与 `v0-baseline.json`<br>`node skills/brand-vi-architect/scripts/extract-site-dna.mjs ./my-site --brand "Acme" --out-report ./legacy-audit.md --out-baseline ./v0-baseline.json` |
| [`compile-handoff.mjs`](./skills/brand-vi-architect/scripts/compile-handoff.mjs) | **Stage 3 确定性编译** | 消费 `brand-vi-handoff.json`（兼容 v3 & v4），零幻觉产出 `DESIGN.md`、`BRAND_VI_SYSTEM.md`、W3C `tokens.dtcg.json`（含 `$extensions.oklch`）、`tokens.css`、单文件冻结手册 `vi-system/brand-book.html`、Tailwind v4 / WP `theme.json`、专属 Skill 与 `AGENTS.md`/`CLAUDE.md`（现代项目保持纯净零山水/零宣纸；东方项目自动启用山水封面与宣纸肌理）<br>`node skills/brand-vi-architect/scripts/compile-handoff.mjs brand-vi-handoff.json --root . --stack all --sync-claude` |
| [`audit-vi.mjs`](./skills/brand-vi-architect/scripts/audit-vi.mjs) | **Stage 4/5 硬门禁** | 零 LLM 本地扫描：WCAG 2.2 + APCA `Lc` 双重实测、反 AI 塑料味（霓虹渐变/圆角失控/Token 漂移）、反廉价红配金中式俗套 (`ANTI_SLOP_CHINESE_CLICHE`)、现代前端防坑（`transition: all`、`<summary>` 嵌套标题、`<dialog>` 冗余 ARIA、`[hidden]` 与内联 `display` 冲突、`prefers-reduced-motion`、WP 裸 `&&`）<br>`node skills/brand-vi-architect/scripts/audit-vi.mjs ./vi-system --tokens ./vi-system/tokens.dtcg.json --strict` |
| [`sync-repo.mjs`](./skills/brand-vi-architect/scripts/sync-repo.mjs) & [`test-suite.mjs`](./skills/brand-vi-architect/scripts/test-suite.mjs) | **仓库自检 CI** | 单源同步根 `SKILL.md` 与 `demo/index.html`（`--check` 接入 CI），并用 Node 原生测试校验 12 套亮/暗色板、46 传统色、OKLCH 碰撞逃逸、山水 SVG/印章、现代项目零山水泄漏与严格门禁（**10/10 回归用例**）<br>`node --test skills/brand-vi-architect/scripts/test-suite.mjs` |

---

## 五、六阶段完整工作流（Stage 0 → Stage 5）

```text
Stage 0 · 场景分流与旧站 DNA 自动体检
   旧站运行 extract-site-dna.mjs 产出《冲突诊断表》与 V0 基线；新站直入访谈
        ↓
Stage 1 · 渐进式访谈（2 轮选择题）+ 无限不撞色预推演
   按行业匹配国际现代或东方水墨方向，结合 --avoid 姐妹站防撞色、声线、商业组件与技术栈
        ↓
Stage 2 · v8.0 真品牌双轨试穿工作台（16 面板 · 89 方案 · 默认无纹理）
   单文件双击打开，输入品牌名，玩转 OKLCH 换一批/上传 Logo 取色，按需选用东方模块，模拟 390px/Dark/RTL 并签字
        ↓
Stage 3 · 确定性编译冻结标准资产（handoff-v4）
   compile-handoff.mjs 一键生成 DESIGN.md + W3C DTCG (OKLCH) + tokens.css + brand-book.html + Tailwind/WP + 专属 Skill + AGENTS.md
        ↓
Stage 4 · 本地硬门禁（WCAG + APCA + 反塑料味）+ 真浏览器双视口验收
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

### 方式二：克隆仓库手动配置（已安装旧版执行 `git pull` 即可升级）
```bash
git clone https://github.com/evolution301/brand-vi-architect.git
```
将 `skills/brand-vi-architect` 目录复制到所用 AI 工具（Antigravity / Claude Code / Codex / Cursor / Windsurf 等）的技能目录：
- **本机全局生效**：`~/.agents/skills/brand-vi-architect/`
- **单项目团队共享**：`<项目根目录>/.agents/skills/brand-vi-architect/`

---

## 七、常用 AI 指令模板（直接复制使用）

### 场景一：筹备全新品牌官网（通用现代行业 · 防多客户撞色）
> 请调用 `brand-vi-architect` 技能。我要打造一个全新的工业/科技品牌官网，请保持干净无纹理的现代风格，先通过两轮访谈确认定位，再用 `generate-palettes.mjs --style modern` 生成 6 套不撞色 OKLCH 方案（避开已有站主色），并交付 v8.0 交互式工作台供我实景试穿与签字。

### 场景二：打造东方水墨山水风新品牌官网（按需启用东方轨）
> 请调用 `brand-vi-architect` 技能。我要做一个带有宋韵水墨、东方山水意境的品牌官网，请用 `generate-palettes.mjs --style oriental` 生成 6 套不撞色传统色方案，并在 v8.0 工作台中启用东方水墨山水模块供我实景试穿与签字。

### 场景三：旧站规范重构（带 Stage 0 逆向体检）
> 请调用 `brand-vi-architect` 技能。请先运行 `extract-site-dna.mjs` 扫描当前仓库样式、字体与图标资产，给出《旧站视觉资产与冲突诊断表》和 `v0-baseline.json`，再结合访谈定制 v8.0 选型工作台。

### 场景四：选型签字后确定性编译冻结（Stage 3 + Stage 4）
> 我已将导出的 `brand-vi-handoff.json` 放入项目根目录，请运行 `compile-handoff.mjs --root . --stack all --sync-claude` 完成 Stage 3 冻结，再运行 `audit-vi.mjs --strict` 验证过关。

---

## 八、仓库目录一览

```text
brand-vi-architect/
├── .github/workflows/ci.yml                     # CI：单源同步 + 10项单测 + 严格门禁 + OKLCH CLI 冒烟
├── README.md                                    # 中文旗舰文档（本文件）
├── README.en.md                                 # 英文旗舰文档（English Edition）
├── SKILL.md                                     # 由单源自动同步的根目录入口
├── demo/
│   └── index.html                               # v8.0 16 面板双轨工作台（默认干净无纹理，双击即开）
├── docs/screenshots/                            # 11 张 v8.0 2× 高清实景截图（现代默认轨 + 按需东方轨）
└── skills/brand-vi-architect/
    ├── SKILL.md                                 # v8.0 Stage 0–5 完整执行规范（唯一真源）
    ├── references/                              # 6 份行业原型、访谈剧本、图形铁律与防坑清单
    ├── scripts/
    │   ├── lib/color-math.mjs                   # 零依赖 OKLCH/OKLab/APCA/WCAG 求解与防撞色引擎
    │   ├── lib/traditional-colors.mjs           # 46 种考据中国传统颜料色典 + 6 套按需水墨色板
    │   ├── lib/shanshui-svg.mjs                 # 按需调用的纯算法 SVG 远山烟岚与动态朱砂印章生成器
    │   ├── lib/presets.mjs                      # 12 双轨色板、8 排印、9 辅助图形、7 几何与 6 声线真源
    │   ├── generate-palettes.mjs                # v8.0 无限不撞色 OKLCH 配色生成 CLI（支持 --avoid）
    │   ├── compile-handoff.mjs                  # Stage 3 确定性编译器（handoff-v4 → 全套标准资产）
    │   ├── audit-vi.mjs                         # Stage 4/5 零 LLM 硬门禁（WCAG + APCA + 反塑料味）
    │   ├── extract-site-dna.mjs                 # Stage 0 旧站 DNA 逆向体检与 V0 基线提取器
    │   ├── sync-repo.mjs                        # 双入口单源自动同步与漂移检查
    │   └── test-suite.mjs                       # Node 原生零依赖自动化回归测试套件（10/10）
    └── templates/
        └── interactive-vi-workbench.html        # v8.0 16 面板双轨工作台母版
```

---

## 九、Evolution301 AI 建站「四大金刚」开源底座

`brand-vi-architect` 是 **[Evolution301](https://github.com/evolution301)** 开源 AI 建站基础设施套件的 **第 2 块拼图**，从服务器安全底座、品牌视觉系统、双 100 缓存到语义多语言全链路打通：

| 环节 | 开源项目 | 解决的核心问题 |
|---|---|---|
| **1. 服务器与安全底座** | **[wp-vps-migration-kit](https://github.com/evolution301/wp-vps-migration-kit)** | 一键 VPS 装机、无损 S2S 迁站、一机多站隔离、直连 WP-Cron 与 5 层服务器纵深安全基线 |
| **2. 品牌视觉与设计系统** | **[brand-vi-architect](https://github.com/evolution301/brand-vi-architect)**（本仓库） | 无限不撞色 OKLCH/APCA 引擎、默认纯净现代轨 + 按需东方水墨轨、`DESIGN.md` + W3C DTCG 编译与硬门禁 |
| **3. 整页缓存与双 100 加速** | **[EvolutionCache](https://github.com/evolution301/EvolutionCache)** | 零拷贝整页缓存、AVIF/WebP 转码、3 档稳妥兜底与 AI 自主排障自愈，冲击 PageSpeed 双 100 |
| **4. AI 原生语义多语言** | **[EvolutionTranslate](https://github.com/evolution301/EvolutionTranslate)** | 前台 0 SQL 编译态快照、`<b1>/<a1>` 整句语序重排、95% 收录门禁与全系 AI Agent 零 API 费接管 |

---

## 开源协议

基于 [MIT License](./LICENSE) 开源，由 **[Evolution301](https://github.com/evolution301)** 维护，欢迎自由使用、二次定制与团队共享。
