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

## 三、交互式 HTML 选型工作台（v5.0 旗舰版 · 双栏目录 · 视口模拟 · 60 套方案）

直接双击打开仓库中的 [`demo/index.html`](./demo/index.html)，体验一线设计系统工作台（Storybook 级双栏布局）：
- **左侧 4 大章固定目录 Sidebar**：13 个独立沉浸面板，实时徽标显示每个模块当前选中的版本（`V1–V6`），底部配 `上一节 / 下一节` 翻页；
- **顶部真实模拟器**：一键切换 **`Desktop / 768px 平板 / 390px 手机`** 真实响应式折叠画布，以及 **`LTR / AR RTL`** 全局阅读方向；
- **内嵌高阶生产模块**：慢阻尼 vs 廉价弹跳动效对比器、双通道悬浮客服（WhatsApp/WeChat）、可交互三步表单向导、GEO 直答盒与 E-E-A-T 作者卡；
- **11 大核心模块 × 每项 5–6 套专业结构方案（共 60 套独立变体）**：

| 模块 | 可逐项独立选定的 5–6 套专业方案（共 60 套变体） |
|---|---|
| **01 色彩体系（6 套）** | V1 建筑矿物绿 · V2 杂志纯黑白+暖灰褐 · V3 现代科技松青 · V4 温润砂岩赤陶 · V5 学院深海蓝 · V6 典雅勃艮第酒红 |
| **02 排印与字阶（6 套）** | V1 建筑细无衬线 · V2 时尚高对比衬线 · V3 现代几何无衬线 · V4 温润人文衬线 · V5 报刊编辑体 · V6 工业宽体无衬线 |
| **03 辅助图形（5 套）** | V1 正交蓝图折线格 · V2 垂直光影柱廊 · V3 渐进弧环 · V4 瑞士坐标十字阵 · V5 器物轮廓双弧（均含 `<48px` 75% 补偿） |
| **04 按钮与几何（5 套）** | V1 `0px` 尖锐直角 · V2 `4px` 现代锐角 · V3 `999px` 胶囊圆角 · V4 `1px` 极简线框 · V5 2px 实框+硬朗偏移阴影 |
| **05 导航栏 Header（6 套）** | V1 极简单行 · V2 居中双层杂志 · V3 公告栏+搜索导购 · V4 悬浮岛屿式 · V5 极简抽屉触发 · V6 企业双排双 CTA |
| **06 首屏构图 Hero（6 套）** | V1 全出血左下 · V2 居中宽舞台 · V3 左文右视觉 · V4 上排印下三格画廊 · V5 居中搜索直达 · V6 左图右静谧策展 |
| **07 表单体系（6 套）** | V1 双列框式商务 · V2 建筑下划线 · V3 左右分栏转化 · V4 居中单列聚焦 · V5 可交互三步向导 · V6 单行快捷收集 |
| **08 页脚 Footer（5 套）** | V1 深底 4 列权威 · V2 纯白极简杂志 · V3 双层全宽 CTA · V4 巨型品牌字标宣言 · V5 紧凑单行 |
| **09 文章 Post（5 套）** | V1 三栏 TOC 文档 · V2 单栏居中社论 · V3 双栏内容营销 · V4 深底杂志封面头 · V5 摘要卡+细线长文 |
| **10 404 页面（5 套）** | V1 极简排印 · V2 搜索+3 恢复卡 · V3 左右分栏直达 · V4 工程路径诊断风 · V5 深色画廊兜底 |
| **11 确认页 Thank You（5 套）** | V1 三步预期时间轴 · V2 居中+资料下载 · V3 双栏+即时预约 · V4 摘要核对收据单 · V5 精选案例与文章延展 |

> 选完后滑到第 **12 节**：页面会自动汇总你亲手混搭的 11 项精确组合，点一下 **「一键复制我的混搭定稿指令」** 发回 AI，AI 就会 100% 按你的选择冻结成 `BRAND_VI_SYSTEM.md`、`tokens.css`、站点专属 Skill 与 `AGENTS.md`！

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
