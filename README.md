# Brand VI Architect · AI 时代建站与旧站改造前置 VI 2.0 架构师

> **用 AI 做网站或改旧站前，先花 20 分钟用本 Skill 锁死你的品牌 VI 与组件库——从此每做一个新页面、表单、案例或提案 PPT，都能一轮直出、零走样、零“廉价 AI 模板味”。**

[English README](./README.en.md) · [在线/本地预览交互确认工作台 (`demo/index.html`)](./demo/index.html)

---

## 一、为什么新建网站或改造旧网站前，必须先做 VI 和组件库？

90% 的人在用 AI（Antigravity / Claude Code / Cursor / Codex）建站或改旧站时，习惯一上来就说：*“帮我做一个高端大气的官网首页”*。结果往往在做到第 3 个页面时彻底失控：

| 维度 | ❌ 直接让 AI 写页面（常见翻车） | ✅ 先用 `brand-vi-architect` 定 VI 2.0（降维打击） |
|---|---|---|
| **跨页一致性** | 首页一套色、产品页换个蓝、博客又变成圆角小盒子，像 5 个人拼凑的网站 | 全站锁死唯一 `:root` Token、色彩面积比（如 75/15/10）与 3 档字号尺，做 100 页也像出自同一家大牌设计工作室 |
| **审美与差异化** | 满屏廉价 AI 模板（蓝紫渐变、无意义徽章、文字墙、同公司多站长得一模一样） | 先通过深度访谈挖出**你的真实买家画像**，定制专属辅助图形（Supergraphic）与组件重心，同公司多站彻底零串台 |
| **改造旧站安全度** | AI 凭猜测覆盖了祖传品牌色、删掉表单交互、两套旧 CSS 打架 | **Stage 0 先审计旧站代码与视觉红线**，列出“保留什么 / 清理什么”，自动归档冲突旧规范 |
| **确认与沟通成本** | 看一堆抽象 Markdown 文字脑补，写完整个站才发现“不是我要的感觉” | **Stage 2 直接交付一个双击就能打开的交互式 HTML 工作台**，你在浏览器里实时切换 A/B/C 方案、点弹窗/Tabs/色卡，满意再签字！ |
| **长期复用不吃灰** | 传统 PDF 规范扔在网盘里没人看，换个新对话 AI 又失忆 | **Stage 3 自动打包成你的站点专属 Skill + 写入项目 `AGENTS.md` / `CLAUDE.md`**，以后任何 AI 进门自动照章执行 |

---

## 二、完整工作流：4 步从想法到“AI 可执行的品牌资产”

```text
Stage 0: 场景分流（新建网站冷启动 / 旧站视觉资产与冲突审计）
   ↓
Stage 1: 渐进式 2 轮对话访谈（每次 2-3 个清晰选择题，绝不甩 20 道大问卷）
   ↓
Stage 2: 生成单文件【交互式 HTML 选型工作台】（vi-system/index.html）
         👉 双击在浏览器打开：切换 A/B/C 视觉方案 · 切换字体 · 复制色卡 · 实测弹窗/Tabs
         👉 勾选你需要的业务组件，点【一键复制定稿指令】发回给 AI
   ↓
Stage 3: 签字冻结全套资产
         1. vi-system/BRAND_VI_SYSTEM.md（唯一权威数学级 VI 2.0 规范）
         2. vi-system/tokens.css（生产可用 CSS 变量）
         3. vi-system/index.html（最终定稿版活体组件库）
         4. .agents/skills/<your-brand>-vi-ui/SKILL.md（你的站点专属 Skill）
         5. 自动同步写入项目 AGENTS.md / CLAUDE.md
   ↓
Stage 4: 真浏览器双视口验收（1440×900 桌面 + 390×844 手机 · 0 报错 · 0 裂图 · 0 溢出）
```

---

## 三、交互式 HTML 确认工作台包含什么？（12 维专业前端全量覆盖 + 签字导出）

下载后直接双击打开仓库里的 [`demo/index.html`](./demo/index.html)，即可亲身体验 3 套 100% 脱敏行业方向（**方案 A 建筑制造 / 方案 B 时尚画廊 / 方案 C 克制科技**），顶部支持**实时切换方案、字体声线、圆角（0px / 4px / 8px）与表单风格（框式 / 下划线式）**，整页 13 个完整板块同步换装：

1. **品牌基础（VI · 01）**：Logo 数学网格（`X` 比例尺）+ `<48px` Favicon `75%` 视觉补偿 + 色彩面积比 & 一键复制色卡 + 双字体排印尺（`tabular-nums`）；
2. **空间栅格与视觉物理（VI · 02）**：12 列响应式栅格与断点（`1440 / 1024 / 390`）、8pt 空间刻度尺、统一 `1.5px` 线性图标集、动效物理曲线与 Z-Index 图层表；
3. **专属辅助图形（VI · 03）**：3 套完全不撞车的原创 Supergraphic（蓝图折线格 / 光影柱廊 / 渐进弧环）+ 5 条数学取景硬约束；
4. **全量按钮矩阵**：Primary / Outline / Ghost / On-Dark Inverted / Dark Outline / Danger / Icon / Text Link × SM/MD/LG 三档 × Hover/Focus/Active/Loading/Disabled 全态；
5. **完整表单生态**：默认/通过/报错/禁用全态、单箭头 `<select>`、Radio/Checkbox/Switch/Range 滑块、按需递增多附件图纸槽位 + 完整商业询盘表单；
6. **全局导航与页脚**：纯白常态 Header + 透明深底 Header + 可交互 3 列 Mega-Menu + 原生移动端侧滑 Drawer + 多语言/RTL 镜像 + 面包屑 + 分页器 + 4 列完整 Footer + GDPR Cookie 同意横幅；
7. **产品详情 PDP 骨架 & 案例灯箱**：多视角缩略图切换、材质色卡选择、MOQ/交期 CTA、原生 `<dialog>` 高清案例灯箱；
8. **完整整页模板舞台（浏览器画框逐页审阅）**：**Blog 归档列表页** + **Single Post 文章详情页（含粘性 TOC 与 65ch 长文排版）** + **404 错误恢复页** + **Thank You 提交成功确认页（回执号 + 3 步预期轴）** + **Privacy / Legal 条款页**；
9. **系统状态、单色图表与跨媒介延展**：4 态语义告警、空状态、无障碍 Tabs、原生 `<details>` FAQ、品牌单色数据图、`16:9 / 3:4 / 9:16 / A4` 四画幅与 PPT 句型 + **底部一键复制签字定稿指令**。

---

## 四、一键安装方式（支持主流 AI 编程工具）

### 方式 1：使用 `skills` CLI 一键安装（推荐）
```bash
npx skills add evolution301/brand-vi-architect
```

### 方式 2：手动克隆到全局 Skill 目录（Antigravity / Claude Code / Codex / Cursor）
```bash
git clone https://github.com/evolution301/brand-vi-architect.git
```
将克隆后的 `skills/brand-vi-architect` 文件夹复制到你的 AI 工具技能目录：
- **Antigravity / 通用全局目录**：`~/.agents/skills/brand-vi-architect/`
- **单个项目内团队共享**：`<你的项目根目录>/.agents/skills/brand-vi-architect/`

---

## 五、「当时怎么跟 AI 说？」直接复制这 4 句指令

### 场景 1：准备从零做一个新网站
> 请调用 `brand-vi-architect` 技能。我要从零搭建一个新的品牌官网，请先通过对话访谈帮我梳理品牌定位、目标买家和视觉方向，然后生成一份可在浏览器里交互挑选和签字确认的 HTML 品牌 VI 2.0 与组件库工作台。

### 场景 2：准备改造、规范化一个已有旧网站
> 请调用 `brand-vi-architect` 技能。我准备改造这个已有旧网站，现在页面颜色、字体和组件很乱。请先扫描我现有仓库里的 CSS、字体、Logo 和旧文档，列出“该保留的资产 vs 该清理的冲突”，再通过访谈帮我定一套新 VI 2.0，并输出交互式 HTML 工作台给我选型确认。

### 场景 3：同一家公司有多个不同定位的站点（防止串台）
> 请调用 `brand-vi-architect` 技能。这是我们公司面向另一群客户的新站点，请务必跟我们已有主站做彻底的 Style 隔离（配色、字体、辅助图形、组件重心全部区隔，绝不换色套皮），先访谈再出交互 HTML 给我拍板。

### 场景 4：在浏览器 HTML 工作台选好之后（定稿冻结）
直接点击 HTML 页面底部的 **「一键复制定稿指令发给 AI」** 按钮，粘贴发回对话框，AI 就会自动帮你冻结 `BRAND_VI_SYSTEM.md`、`tokens.css`、站点专属 Skill，并同步写进你项目的 `AGENTS.md` / `CLAUDE.md`。

---

## 六、仓库结构

```text
brand-vi-architect/
├── README.md                                  # 中文会员完整指南（本文件）
├── README.en.md                               # English Guide
├── SKILL.md                                   # 根目录 Skill 入口
├── demo/
│   └── index.html                             # 双击即开的 3 行业交互式 VI 选型示范页
└── skills/brand-vi-architect/
    ├── SKILL.md                               # 标准 Skill 主执行指令
    ├── references/
    │   ├── brand-interview-playbook.md        # 渐进式 2 轮品牌访谈剧本
    │   ├── frontend-system-checklist.md       # 专业前端设计系统 12 维必确认清单
    │   ├── industry-archetypes.md             # 5 大行业脱敏视觉蓝图
    │   ├── supergraphic-math-rules.md         # Logo 比例尺 + 辅助图形 5 条数学铁律
    │   └── web-pitfall-checklist.md           # 现代前端与真浏览器验收防坑清单
    └── templates/
        └── interactive-vi-workbench.html      # 交互式 HTML 选型与签字工作台母版
```

## License

[MIT License](./LICENSE) — 欢迎会员与开发者自由使用、定制与内部分享。
