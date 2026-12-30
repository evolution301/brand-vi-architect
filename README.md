<div align="center">

# Brand VI Architect v7.0

**Evolution301 AI 建站基础设施 · 品牌视觉操作系统与设计系统（2/4）**

*写下第一行网站代码之前，用 20 分钟完成真品牌试穿、可视化拍板、确定性标准编译与反 AI 味硬门禁*

**简体中文** · [English](./README.en.md)

[![Release](https://img.shields.io/github/v/release/evolution301/brand-vi-architect?style=flat-square&color=111827&label=版本)](https://github.com/evolution301/brand-vi-architect/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/evolution301/brand-vi-architect/ci.yml?style=flat-square&label=CI%20门禁)](https://github.com/evolution301/brand-vi-architect/actions)
[![Workbench](https://img.shields.io/badge/真品牌工作台-16%20面板%20·%2074%20方案%20+%20自定义%20Hex%2FLogo-3d473c?style=flat-square)](#二实景样板图集v70-真品牌试穿工作台)
[![Standards](https://img.shields.io/badge/标准互操作-DESIGN.md%20%7C%20W3C%20DTCG%20%7C%20Tailwind%20%7C%20WP-0f766e?style=flat-square)](#三零依赖确定性引擎从旧站体检到硬门禁)
[![Viewport](https://img.shields.io/badge/内置模拟-桌面%20%7C%20768px%20%7C%20390px%20%7C%20Dark%20%7C%20RTL%20%7C%20中英-1e3a5f?style=flat-square)](#二实景样板图集v70-真品牌试穿工作台)
[![License](https://img.shields.io/badge/许可证-MIT-64748b?style=flat-square)](#开源协议)

[为什么先建视觉宪法](#一为什么新建网站或改造旧站之前必须先建立-vi-与设计系统) ·
[v7.0 真品牌工作台图集](#二实景样板图集v70-真品牌试穿工作台) ·
[三大零依赖确定性引擎](#三零依赖确定性引擎从旧站体检到硬门禁) ·
[六阶段完整闭环](#四六阶段完整工作流stage-0--stage-5) ·
[快速安装与指令](#五快速安装) ·
[四大金刚矩阵](#八evolution301-ai-建站四大金刚开源底座)

</div>

---

> **专为新建品牌官网、多品牌站群隔离与旧站规范重构打造的全闭环 AI 视觉操作系统（Zero-Dependency）**：
> 旧站自动逆向提取视觉 DNA 与冲突诊断；新站经两轮渐进访谈交付可双击打开的 **16 面板真品牌试穿工作台**（实时输入品牌名、自定义品牌主色 Hex 自动推导 Light/Dark 色阶与 WCAG 2.2 对比度、上传 SVG/PNG Logo、切换 `768px / 390px / Dark / AR RTL / 中英`）；签字后一键**确定性编译**出行业通用的 `DESIGN.md`、W3C DTCG 三层 `tokens.dtcg.json`、`tokens.css`、单文件冻结品牌手册 `vi-system/brand-book.html`、Tailwind v4 / WordPress `theme.json`、站点专属防失忆 Skill 与 `AGENTS.md / CLAUDE.md`，并配本地零 LLM 自动化门禁与上线后精修动词。

![Brand VI Architect v7.0 真品牌试穿工作台总览](./docs/screenshots/01-overview-mineral.png)

---

## 一、为什么新建网站或改造旧站之前，必须先建立 VI 与设计系统？

在 AI 辅助建站时代，生成一个单页只需要几分钟，但**让整站在 20 个页面、多个对话窗口和多次迭代之后依然保持克制、统一、高辨识度**，依然是最稀缺的工程能力。

| 常见困境 | 直接让 AI 逐页写的隐患 | 使用 Brand VI Architect v7.0 的闭环解法 |
|---|---|---|
| **视觉漂移与 AI 塑料味** | 每页一套配色、紫蓝霓虹渐变、6 种杂乱圆角，整站缺乏品牌秩序 | 锁定唯一色彩比例、字阶、几何与品牌声线，并用本地门禁 `audit-vi.mjs` 扫描杜绝漂移与 AI Slop |
| **审美形容词失真** | 说“高端大气”，AI 和甲方理解完全不同，反复返工扯皮 | 用单文件可视化工作台把抽象审美变成 74 套结构方案 + 自有品牌名/主色/Logo 实时试穿与逐页签字 |
| **规范与代码脱节** | 静态文档放网盘吃灰，或依赖 LLM 手抄色值导致对比度翻车 | `compile-handoff.mjs` 确定性编译输出 `DESIGN.md`、W3C DTCG 三层 Token、`tokens.css`、Tailwind/WP 适配器与专属 Skill |
| **旧站重构盲改失控** | 误伤既有品牌主色，历史 CSS 与多份过时规范互相打架 | Stage 0 自动运行 `extract-site-dna.mjs` 聚类旧站碎片色与字体冲突，生成 `V0 基线` 导入工作台平滑收敛 |

---

## 二、实景样板图集（v7.0 真品牌试穿工作台）

仓库内置纯单文件零构建演示页 [`demo/index.html`](./demo/index.html)（下载即可双击打开）。包含 **4 大章、16 面板、74 套专业结构方案**，左侧内置**真品牌实时试穿坞**（输入品牌名、自定义主色 Hex），顶栏支持 **`Desktop / 768px / 390px`、`Light / Dark`、`LTR / RTL`、`中 / EN`** 实时联动：

### 1. Light / Dark 亮暗双模 + 商业核心模块与 PDP 骨架（v7.0 新增）
6 套内置色板与任意自定义 Hex 主色均自动推导并经 WCAG 2.2 亮/暗双模校验；新增第 08 面板「商业模块与产品骨架（PDP）」，覆盖 B2B 工程参数台账 + MOQ 阶梯、展厅材质色卡、B2C SKU 选择器、SaaS 定价矩阵与咨询实证案例。

![暗色模式与 B2B 工程参数台账 PDP 骨架](./docs/screenshots/10-dark-mode-commercial-pdp.png)

### 2. 排印声线、多语种混排与品牌语言声线（6 字体 + 5 声线）
6 套双字体方案启用 `tabular-nums` 等宽数字对齐与 `65ch` 阅读行宽；新增第 05 面板「品牌声线与界面微文案」，统一全站 CTA 动词、报错口径与空状态语气。

![排印声线与静奢黑白风格样板](./docs/screenshots/02-typography-editorial.png)

### 3. 本地上传真实 Logo、`50% → 75%` 小尺寸补偿与 5 套辅助图形
支持本地载入品牌 SVG/PNG Logo 即时预览全站 Header/Footer 与 `<48px` Favicon 75% 光学补偿，并锁定五项辅助图形数学取景约束。

![科技松青与渐进弧环辅助图形样板](./docs/screenshots/03-supergraphic-tech.png)

### 4. 按钮几何语言与全轨容器自适应动效对比器
涵盖 0px 尖锐直角、4px 锐角、胶囊圆角、极简线框与硬朗偏移框 5 套几何体系，内置基于 CSS Container Query Units（`100cqi`）的全轨慢阻尼 vs 弹跳实时对比器。

![典雅酒红与全轨阻尼动效对比器样板](./docs/screenshots/04-motion-buttons.png)

### 5. 全局导航栏架构（6 套）与 390px 手机真视口模拟
6 套信息密度迥异的导航栏实时继承自定义品牌名与 Logo；顶栏一键收缩为 `768px` / `390px` 容器查询视口，实测单列折叠与触控节奏。

![全局导航栏与悬浮岛屿式架构样板](./docs/screenshots/05-header-variants.png)

![顶部 390px 手机真视口模拟器实景](./docs/screenshots/06-mobile-390-simulator.png)

### 6. 表单体系（6 套 · 含可单步推进的三步向导）与文章 GEO + E-E-A-T（5 套）
涵盖双列框式、建筑下划线、左右分栏、居中单列、交互式三步向导与单行快捷栏；文章页原生融入面向 AI 搜索的 GEO 直答摘要盒与作者权威卡。

![温润砂岩赤陶与三步向导表单样板](./docs/screenshots/07-form-wizard.png)

![学院深海蓝与三栏 GEO 文章详情页样板](./docs/screenshots/08-post-geo-eeat.png)

### 7. 跨媒介四画幅实时联动预览（v7.0 新增）
将当前选定的色彩、字体、品牌名与上传的 Logo 同步映射至 `16:9` 提案 PPT、`A4` 规格书、`3:4` 社媒图与 `9:16` 短视频封面，一次定稿跨媒介零走样。

![跨媒介四画幅联动预览样板](./docs/screenshots/11-cross-media-4ratio.png)

### 8. 第 16 面板：逐页结论、P0/P1/P2 与浏览器直出 `DESIGN.md` / DTCG / CSS
每页底部审阅条同步点亮侧栏状态点；第 16 面板支持实时切换预览并一键下载 `brand-vi-handoff.md`、标准 **`DESIGN.md`**、**`tokens.css`**、W3C **`tokens.dtcg.json`** 与跨电脑续审 **`brand-vi-handoff.json`**。

![第 16 面板审阅定稿与 DESIGN.md 直出中心样板](./docs/screenshots/09-signoff-export.png)

---

## 三、零依赖确定性引擎（从旧站体检到硬门禁）

v7.0 在 `skills/brand-vi-architect/scripts/` 下内置一套 **100% 零第三方依赖（纯 Node.js 22 ESM）** 的工程引擎，彻底消除“靠大模型手抄色值”和“口头宣称合规”：

| 脚本 | 对应阶段 | 核心能力与命令示例 |
|---|---|---|
| [`extract-site-dna.mjs`](./skills/brand-vi-architect/scripts/extract-site-dna.mjs) | **Stage 0 旧站体检** | 扫描旧站 CSS/HTML/PHP，聚类近似色碎片、盘点混用字体与杂乱圆角，输出冲突诊断表与可导入工作台的 `v0-baseline.json`<br>`node skills/brand-vi-architect/scripts/extract-site-dna.mjs ./my-site --brand "Acme" --out-report ./legacy-audit.md --out-baseline ./v0-baseline.json` |
| [`compile-handoff.mjs`](./skills/brand-vi-architect/scripts/compile-handoff.mjs) | **Stage 3 确定性编译** | 消费 `brand-vi-handoff.json`，零幻觉一键产出 **`DESIGN.md`**、`BRAND_VI_SYSTEM.md`、`pages/_override-template.md`、W3C **`tokens.dtcg.json`**（3 层亮暗）、`tokens.css`（含阿语 RTL 连笔保护）、单文件冻结手册 **`brand-book.html`**、Tailwind v4 `@theme`、WordPress `theme.json`、站点专属 Skill 与幂等 `AGENTS.md`/`CLAUDE.md`<br>`node skills/brand-vi-architect/scripts/compile-handoff.mjs brand-vi-handoff.json --root . --stack all --sync-claude` |
| [`audit-vi.mjs`](./skills/brand-vi-architect/scripts/audit-vi.mjs) | **Stage 4/5 硬门禁** | 零 LLM 本地扫描：WCAG 2.2 对比度实测、反 AI 塑料味（霓虹渐变/圆角失控/Token 漂移）、现代前端防坑（`transition: all`、`<summary>` 嵌套标题、`<dialog>` 冗余 ARIA、`hidden` 与内联 `display` 冲突、`prefers-reduced-motion`、WordPress 裸 `&&`）<br>`node skills/brand-vi-architect/scripts/audit-vi.mjs ./vi-system --tokens ./vi-system/tokens.dtcg.json --strict` |
| [`sync-repo.mjs`](./skills/brand-vi-architect/scripts/sync-repo.mjs) & [`test-suite.mjs`](./skills/brand-vi-architect/scripts/test-suite.mjs) | **仓库自检 CI** | 单源同步根 `SKILL.md` 与 `demo/index.html`（`--check` 接入 CI），并用 Node 原生测试校验全部亮/暗色板、自定义 Hex、编译器、门禁与提取器<br>`node --test skills/brand-vi-architect/scripts/test-suite.mjs` |

---

## 四、六阶段完整工作流（Stage 0 → Stage 5）

```text
Stage 0 · 场景分流与旧站 DNA 自动体检
   旧站运行 extract-site-dna.mjs 产出《冲突诊断表》与 V0 基线；新站直入访谈
        ↓
Stage 1 · 渐进式访谈（2 轮选择题）
   厘清买家画像、既有资产/姐妹站隔离、视觉性格、品牌声线、商业组件与技术栈
        ↓
Stage 2 · v7.0 真品牌试穿工作台（16 面板 · 74 方案）
   单文件双击打开，输入品牌名/主色 Hex/Logo，模拟 Desktop/768/390 · Dark · RTL 并逐页签字
        ↓
Stage 3 · 确定性编译冻结标准资产
   compile-handoff.mjs 一键生成 DESIGN.md + W3C DTCG + tokens.css + brand-book.html + Tailwind/WP + 专属 Skill + AGENTS.md
        ↓
Stage 4 · 本地硬门禁 + 真浏览器双视口验收
   audit-vi.mjs --strict 实测零报错 + 1440×900 / 390×844 零溢出零裂图目视复核
        ↓
Stage 5 · 建站后全生命周期视觉治理
   通过站点专属 Skill 随时调用 vi-audit / vi-polish / vi-quieter / vi-bolder / vi-override / vi-drift-check
```

---

## 五、快速安装

### 方式一：命令行一键安装（推荐）
```bash
npx skills add evolution301/brand-vi-architect
```

### 方式二：克隆仓库手动配置
```bash
git clone https://github.com/evolution301/brand-vi-architect.git
```
将 `skills/brand-vi-architect` 目录复制到所用 AI 工具（Antigravity / Claude Code / Codex / Cursor / Windsurf 等）的技能目录：
- **本机全局生效**：`~/.agents/skills/brand-vi-architect/`
- **单项目团队共享**：`<项目根目录>/.agents/skills/brand-vi-architect/`

---

## 六、常用 AI 指令模板（直接复制使用）

### 场景一：筹备全新品牌官网
> 请调用 `brand-vi-architect` 技能。我准备从零打造全新的品牌官网，请先通过简明两轮访谈了解业务定位、受众与品牌声线，再交付一份可输入品牌名/主色/Logo 实景试穿的 v7.0 交互式工作台，待我签字后编译冻结 `DESIGN.md` 与整套 Token。

### 场景二：旧站规范重构（带 Stage 0 逆向体检）
> 请调用 `brand-vi-architect` 技能。请先运行 `extract-site-dna.mjs` 扫描当前仓库样式、字体与图标资产，给出《旧站视觉资产与冲突诊断表》和 `v0-baseline.json`，再结合访谈定制 v7.0 选型工作台。

### 场景三：选型签字后确定性编译冻结（Stage 3 + Stage 4）
> 我已将导出的 `brand-vi-handoff.json` 放入项目根目录，请运行 `compile-handoff.mjs` 完成 Stage 3 冻结（生成 `DESIGN.md`、W3C DTCG `tokens.dtcg.json`、`tokens.css`、站点专属 Skill 并同步 `AGENTS.md` / `CLAUDE.md`），再运行 `audit-vi.mjs --strict` 验证过关。

### 场景四：上线后日常开发精修与审计（Stage 5）
> 请按本项目专属 VI Skill 执行 `vi-audit` 和 `vi-polish`：先跑 `audit-vi.mjs` 扫描新写的落地页是否存在 Token 漂移或防坑违规，再按 `Persuade / Operate` 页面模式统一字阶、间距与对比度。

---

## 七、仓库目录一览

```text
brand-vi-architect/
├── .github/workflows/ci.yml                     # CI：单源同步校验 + 自动化单测 + 严格门禁自检
├── README.md                                    # 中文旗舰文档（本文件）
├── README.en.md                                 # 英文旗舰文档（English Edition）
├── SKILL.md                                     # 由单源自动同步的根目录入口
├── demo/
│   └── index.html                               # v7.0 16 面板真品牌试穿工作台（双击即开）
├── docs/screenshots/                            # 11 张 v7.0 多风格高清实景截图
└── skills/brand-vi-architect/
    ├── SKILL.md                                 # v7.0 Stage 0–5 完整执行规范（唯一真源）
    ├── references/
    │   ├── brand-interview-playbook.md          # 渐进式品牌访谈剧本
    │   ├── brand-voice-microcopy.md             # 5 大品牌声线与界面微文案规范
    │   ├── frontend-system-checklist.md         # 专业前端设计系统 12 维清单
    │   ├── industry-archetypes.md               # 5 大行业脱敏视觉原型库
    │   ├── supergraphic-math-rules.md           # Logo 网格与辅助图形 5 项数学铁律
    │   └── web-pitfall-checklist.md             # 现代前端与真浏览器验收防坑清单
    ├── scripts/
    │   ├── lib/color-math.mjs                   # 零依赖 WCAG 2.2 对比度与自定义主色推导引擎
    │   ├── lib/presets.mjs                      # 亮/暗双模色板、排印、声线与模块真源
    │   ├── compile-handoff.mjs                  # Stage 3 确定性编译器（DESIGN.md/DTCG/CSS/Skill）
    │   ├── audit-vi.mjs                         # Stage 4/5 零 LLM 硬门禁与反 AI 味扫描器
    │   ├── extract-site-dna.mjs                 # Stage 0 旧站 DNA 逆向体检与 V0 基线提取器
    │   ├── sync-repo.mjs                        # 双入口单源自动同步与漂移检查
    │   └── test-suite.mjs                       # Node 原生零依赖自动化回归测试套件
    └── templates/
        └── interactive-vi-workbench.html        # v7.0 16 面板真品牌试穿工作台母版
```

---

## 八、Evolution301 AI 建站「四大金刚」开源底座

`brand-vi-architect` 是 **[Evolution301](https://github.com/evolution301)** 开源 AI 建站基础设施套件的 **第 2 块拼图**，从服务器安全底座、品牌视觉系统、双 100 缓存到语义多语言全链路打通：

| 环节 | 开源项目 | 解决的核心问题 |
|---|---|---|
| **1. 服务器与安全底座** | **[wp-vps-migration-kit](https://github.com/evolution301/wp-vps-migration-kit)** | 一键 VPS 装机、无损 S2S 迁站、一机多站隔离、直连 WP-Cron 与 5 层服务器纵深安全基线 |
| **2. 品牌视觉与设计系统** | **[brand-vi-architect](https://github.com/evolution301/brand-vi-architect)**（本仓库） | 20 分钟确立品牌 VI 2.0、v7.0 真品牌试穿工作台、`DESIGN.md` + W3C DTCG 确定性编译与反 AI 味门禁 |
| **3. 整页缓存与双 100 加速** | **[EvolutionCache](https://github.com/evolution301/EvolutionCache)** | 零拷贝整页缓存、AVIF/WebP 转码、3 档稳妥兜底与 AI 自主排障自愈，冲击 PageSpeed 双 100 |
| **4. AI 原生语义多语言** | **[EvolutionTranslate](https://github.com/evolution301/EvolutionTranslate)** | 前台 0 SQL 编译态快照、`<b1>/<a1>` 整句语序重排、95% 收录门禁与全系 AI Agent 零 API 费接管 |

---

## 开源协议

基于 [MIT License](./LICENSE) 开源，由 **[Evolution301](https://github.com/evolution301)** 维护，欢迎自由使用、二次定制与团队共享。
