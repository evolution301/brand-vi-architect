# 专业前端设计系统 12 维必确认清单（Frontend Design System Master Checklist）

> 本清单用于约束 `brand-vi-architect`：无论新建网站还是改造旧站，**绝不允许只给几个色块和按钮就草率收工**。凡交付给会员确认的交互式 HTML 工作台与最终 `BRAND_VI_SYSTEM.md`，必须逐项覆盖以下 12 个专业前端工程维度。

---

## 1. 品牌基础与数学网格（Brand Foundation）
- Logo 标准组合比例尺（基准 `X`/`H`、净空 `≥0.5X`、最小屏幕宽度）
- 头像与 `<48px`（32px/16px Favicon）单标 `50% → 75%` 视觉补偿
- 色彩面积比（如 75/15/10 或 80/18/2）+ WCAG AA/AAA 对比度 + 4 态语义色 + 禁用色红线
- 双字体族排印尺（H1 / H2 / H3 / Body `58–65ch` / UI / `tabular-nums`）
- 原创辅助图形（Supergraphic）+ 5 条数学取景硬约束

## 2. 空间布局、12 列栅格、断点与容器（Grid, Spacing & Breakpoints）
- **8pt/4pt 空间刻度尺**：`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px`
- **响应式断点**：Desktop (`>=1280px`) · Tablet (`768–1024px`) · Mobile (`390px` 基准零溢出)
- **容器宽与区段节奏**：宽容器 (`1320–1440px`)、正文阅读窄栏 (`65ch`)、白/浅灰交替区段上下留白 `clamp()`
- **图片画幅与防 CLS 契约**：锁定 `16:9 / 3:2 / 4:3 / 1:1 / 3:4` 标准容器比例、`width/height` 属性、`object-fit: cover` 与 LCP 首图 `fetchpriority="high"`

## 3. 图标、圆角、阴影、动效与 Z-Index 图层（Visual Physics）
- **图标系统**：统一描边粗细（`1.5px` 或 `2px`）、线帽风格（方角/圆角）、尺寸档（`16/20/24px`）
- **圆角与阴影阶梯**：严格定义全站 2–3 档半径与阴影（或明确 `0px` 零投影）
- **动效物理曲线**：微交互 `140–180ms`、面板展开 `240–320ms`、大图缩放 `500–800ms`，禁止 `transition: all`，强制 `@media (prefers-reduced-motion: reduce)`
- **Z-Index 契约**：Base (`1`) < Sticky Header (`900`) < Dropdown (`1000`) < Floating Widget (`1050`) < Modal/Drawer (`top-layer` 原生 `<dialog>`) < Toast (`1200`)

## 4. 全量按钮体系（All Buttons & States）
- 变体：Primary Solid / Secondary Outline / Ghost Subtle / On-Dark Inverted / Dark Outline / Danger / Icon-only / Expanding Text Link
- 尺寸：`SM (36px)` / `MD (44px)` / `LG (52px)`（移动端触控热区 `>= 44px`）
- 全态：Default / Hover / Active / Focus-Visible / Disabled / Loading 旋转态（锁死悬浮文字对比度）

## 5. 完整表单生态（Complete Form System）
- 表单风格选型（经典框式 vs 极简下划线式）
- 全控件：Text / Email / Tel / Search / 单箭头 `<select>` / Textarea / Radio / Checkbox / Switch / Range 滑块 / 多文件上传槽位（带上限计数）
- 全状态：Default / Focus / Valid 通过 / Error 报错（边框 + 文字双提示）/ Disabled 只读
- 真实完整商业询盘表单组合（含隐私勾选与提交反馈）

## 6. 全局导航壳体（Header, Mega-Menu, Drawer & Wayfinding）
- 透明叠图 Header（Hero 顶层）+ 纯白实底 / 滚动收紧态 Header
- 3 列 Mega-Menu 下拉面板（品类 + 服务 + 精选推荐卡）
- 移动端原生侧滑抽屉（Mobile Drawer）
- 多语言切换器（含阿拉伯语等 `dir="rtl"` 镜像切换）
- 面包屑（Breadcrumb）与分页器（Pagination）

## 7. 全局页脚与合规挂件（Footer, GDPR Cookie Banner & Floating Widget）
- 4–5 列完整商业页脚（品牌宣言 + 认证资质 + 导航列 + 直连方式 + Newsletter 订阅 + 法务底条 + Back-to-top）
- GDPR Cookie 同意横幅（接受/仅必要/自定义设置）
- 悬浮直连挂件（如 WhatsApp / 客服入口，不遮挡核心 CTA）

## 8. 商业转化组件与产品详情 PDP 骨架（Commercial Modules & PDP）
- 产品卡片（含比例图、规格、单一主动作，禁图上杂乱贴纸）
- **产品详情页（PDP）核心骨架**：主图 + 缩略图切换、规格/材质选择器、起订量/价格阶梯、主询盘/加购 CTA、详情 Tabs
- 真实案例 Lookbook 卡 + 原生 `<dialog>` 高清灯箱（Lightbox）
- 客户证言/团队卡片 + 参数对比表

## 9. 系统状态反馈与品牌单色数据可视化（System Feedback & Data Viz）
- 4 态语义告警条（Success / Warning / Error / Info）
- 空状态（Empty State，含单主恢复按钮）、骨架屏（Skeleton）、步骤条（Stepper）、进度条、Toast
- 品牌同色阶 + 灰阶数据可视化（柱图 / 环形指标 / 水平占比条，禁彩虹色）
- 原生 `<details>` FAQ 手风琴与无障碍 Tabs（含 `hidden="until-found"` 防点击拦截 CSS）

## 10. 内容与博客整页模板（Blog Archive & Single Post Demo）
- **博客归档列表页**：分类筛选 Tabs + 搜索 + 1+2 非对称精选流 + 分页器
- **文章详情页（Post Demo）**：面包屑 + H1 + 作者/日期/阅读时长 + 左侧粘性 TOC 目录 + 中间 `65ch` 长文（H2/H3/引用块/参数表/列表/图文）+ 右侧固定转化卡

## 11. 关键兜底与转化承接整页（404 / Thank You / Legal）
- **404 Not Found 恢复页**：品牌大号 `404` + 站内搜索 + 3 个高频直达恢复卡 + 返回首页 CTA
- **Thank You 转化确认页**：回执编号（`tabular-nums`）+ “接下来发生什么”3 步预期时间轴 + 即时联系快捷通道 + 画册下载
- **Privacy / Terms 条款长文规范**：左目录 + `65ch` 清晰编号排版

## 12. 跨媒介延展与 AI 交付闭环（Cross-Media & AI Skill Sync）
- `16:9` / `3:4` / `9:16` / `A4` 四画幅版式网格 + 8 类按表达句型命名的 PPT 模板矩阵
- 交互工作台底部「签字确认 & 复制定稿指令」→ Stage 3 冻结为 `BRAND_VI_SYSTEM.md` + `tokens.css` + 站点专属 Skill + 强制同步目标仓库 `AGENTS.md` / `CLAUDE.md`
