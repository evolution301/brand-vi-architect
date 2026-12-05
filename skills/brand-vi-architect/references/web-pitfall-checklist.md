# 现代前端与真浏览器验收防坑清单（Web Pitfall Checklist）

> 本清单沉淀自多轮真实生产站点与 Playwright 双端自动化实测，交付任意 `vi-system/index.html` 或生产页面前必须逐条核验。

---

## 1. 现代 HTML/CSS 交互实测踩坑

1. **`hidden="until-found"` Tab 面板叠层拦截点击（高频隐形坑）**
   - **现象**：当多个 `role="tabpanel"` 共享 `grid-area: 1 / 1` 且非激活面板使用 `hidden="until-found"`（而非 `display: none`）时，排在 DOM 后方的隐藏面板在 Chromium 中仍保留布局盒，会直接拦截排在前面可见面板内部的按钮点击！
   - **强制修复**：
     ```css
     [role="tabpanel"][hidden] { pointer-events: none; z-index: 0; }
     [role="tabpanel"]:not([hidden]) { position: relative; z-index: 1; }
     ```
   - **附带规则**：切勿把 `padding`/`border`/`background` 写在带 `hidden="until-found"` 的面板本体上，必须放在内层 wrapper，避免隐藏面板渲染出空条。

2. **原生 `<dialog>` 模态框无障碍与兼容**
   - 严禁在原生 `<dialog>` 上重复添加 `role="dialog"` 或 `aria-modal="true"`。
   - 必须同时设置 `dialog:modal { overscroll-behavior: contain; }` 与 `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }` 防止背景页面穿透滚动。
   - 使用 `closedby="any"` 实现点击遮罩关闭，并为不支持 `closedBy` 的浏览器提供 `pointerdown` + `pointerup` 矩形坐标外点击回退；在 `close` 事件中清空 `dialog.returnValue = ''`。

3. **原生 `<details>` 手风琴无障碍**
   - **严禁在 `<summary>` 内嵌套 `<h3>`/`<h4>` 标题**（屏幕阅读器会将 `<summary>` 暴露为按钮并吞掉内部标题语义）。
   - 用 `list-style: none` 隐藏默认三角，用 `::before` 在文案左侧紧贴绘制旋转箭头；用 `details::details-content` + `interpolate-size: allow-keywords` + `transition-behavior: allow-discrete` 实现渐进展开动画，并包裹在 `@media (prefers-reduced-motion: no-preference)` 中。

4. **过渡动画与悬浮对比度红线**
   - 严禁写 `transition: all`；必须显式列出过渡属性（如 `background-color, border-color, color, transform`）。
   - 按钮必须显式锁定 `:hover`、`:focus-visible`、`:active` 的文字与背景色，防止 CMS/主题框架（如 WordPress GeneratePress）的全局默认灰底把按钮字吃掉。
   - 若目标为 WordPress `post_content` 页面，内联 `<script>` 中**严禁出现裸 `&&`**（WordPress 会编码为 `&#038;&#038;` 直接炸掉脚本），一律改用嵌套 `if`。

5. **消除 `/favicon.ico` 404 控制台报错**
   - 独立交付的 `vi-system/index.html` 必须在 `<head>` 嵌入符合 `<48px` 75% 视觉补偿规范的内联 SVG Favicon（`<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,...">`），实现真正的 `0 console errors`。

---

## 2. 真浏览器双视口验货标准

1. **Windows 本机 Playwright 免下载通道**：若系统未安装 `chromium_headless_shell`，直接传 `channel="msedge"`（或 `channel="chrome"`）复用系统浏览器内核；含多引号脚本一律落盘 `.py` 文件执行，避免 PowerShell 引号转义报错。
2. **双视口硬指标**：
   - 桌面 `1440×900` 与手机 `390×844` 均满足 `document.documentElement.scrollWidth <= window.innerWidth`（`0` 横向溢出）；
   - `0` Console Error、`0` PageError；
   - `100%` 图片 `complete === true && naturalWidth > 0`（`0` 裂图）；
   - 每个交互组件（方向切换、字体切换、色卡复制、Tabs、筛选器、弹窗打开与 Esc 关闭、签字指令复制）均经过真实点击断言。
3. **亲眼复查渲染截图**：自动化数值通过后仍需目视检查桌面与手机截图，专门抓 3 类常见视觉瑕疵——辅助图形压字、顶栏导航过宽挤压裁切、卡片大号 KPI 异常折行。
