# 博客群通用建站与 SEO/GEO/Bing 准则（v2 终版）

> 保存本文件，每次新开文件夹建站时直接喂给 AI 即可按此标准执行。

## 一、交互、工程与 Git 交付准则
1. **先方案后落盘**：任何文件写入或修改前，必须先给方案/Diff，征得明确同意后再执行。
2. **改动前全站搜索**：修改标题、Slug、分类、图片路径或全局配置前，先全站检索所有引用并同步更新。
3. **脚手架与数据解耦**：先搭建纯中性框架并通过 SEO/Oxlint/SSG 门禁，再通过独立 JSON/Markdown 注入真实品牌与推广数据。
4. **Git 交付边界**：仅在对应项目目录执行本地 `git add` 与 `git commit`，**严禁执行 `git push`**；提交后给出本地目录路径与手动推送命令。
5. **代码质量**：严格 TypeScript（禁隐式 `any`），通过 `Oxlint`（0 警告、0 报错），禁止破坏 LCP/CLS 的重型无用依赖。

## 二、批量建站“三层解耦”架构（千站千面）
1. **Layer 1：跨站通用门禁与发布底座（100% 复用）**
   - 直接校验最终静态产物 `dist/` + 读取 SSOT 数据（草稿状态、`dataStatus`、`dateModified`）。
2. **Layer 2：统一 SSOT 数据契约（千站共享）**
   - `site.json`、`brands.json`、`plans.json`、`clients.json`、`changelog.json`、`posts.json`、`tutorials.json`、`authors.json`。
3. **Layer 3：可插拔 UI 与模板层（千站千面）**
   - 每个新站独立设计 **Site DNA**，遵循克制极简美学：禁原生 Emoji、禁高饱和渐变、禁 AI 大圆角与闪烁指示点；图标统一 `lucide-react`（`strokeWidth={1.25}`，`14px–20px`）；动效统一 `transition-all duration-200 ease-out`。
   - **标准顶部导航（6 项）**：`主页`（`/`）、`机场推荐`（`/recommendations/`）、`客户端教程`（`/tutorials/`）、`工具导航`（`/tools/`）、`动态`（`/changelog/`）、`关于`（`/about/`）；每家机场独立成文（`/posts/:slug/`）。

## 三、Cloudflare Pages 部署、URL 与 `_redirects` 准则
1. **五端斜杠 100% 一致**：目录输出（`about/index.html`）全站带尾斜杠；扁平输出（`about.html`）全站无尾斜杠。**实际 URL、canonical、sitemap、内链、IndexNow** 五端一致。
2. **`/go/:slug` 推广中转**：使用 CF Pages `_redirects` 实现服务端 `302` 或 `307` 跳转，**不输出任何 HTML 页面**；`robots.txt` 中 `Disallow: /go/`，且不进 `sitemap.xml`。
3. **`_redirects` 规范**：旧 URL 迁移覆盖 `301/302/307/308`；总条数上限（静态 2000 + 动态 100）纳入告警。
4. **真实 404**：不存在路径返回真实 `HTTP 404`，严禁 Soft 404；无独立内容的 `/tag/*` 聚合页直接 `noindex` 或关闭生成。

## 四、TDK、SEO、Bing 与 GEO/AEO 硬性准则
1. **TDK 硬指标**：
   - **Title**：`40–60` 字符（硬底线 `36–70`，前 30 汉字内放核心实体+意图），全站唯一，分类/列表页禁短标题；`<h1>` 不带站名后缀。
   - **Description**：`150–160` 字符（硬底线 `≥ 140`），全站唯一，**非首页严禁回落 `site.json` 默认描述**。
   - `og:title` / `twitter:title`、`og:description` / `twitter:description` 100% 同步。
2. **SSG 与 `<head>` 顺序**：强制构建期预渲染输出完整裸 HTML；`<meta charset>`、`<title>`、`description`、`canonical` 排在 `<head>` 最前方，JS 脚本 `defer` 或后置。
3. **爬虫与 Sitemap**：
   - `robots.txt` 放行 `bingbot`、`Googlebot`、`OAI-SearchBot`、`ChatGPT-User`、`PerplexityBot`、`Claude-SearchBot`；独立屏蔽训练爬虫（`GPTBot`、`ClaudeBot`、`CCBot`、`Google-Extended`）；屏蔽 `/go/` 与带参搜索页，不误拦 CSS/JS。
   - `sitemap.xml` 的 `<lastmod>` 取真实 `dateModified`；执行正向完整性校验（`已发布且可索引页面 ⊆ sitemap ⊆ 200 规范 URL`）。
   - 新站上线及内容实质更新/删除（404/410）时，通过 `IndexNow` 增量推送（单批上限 10,000 条）；按 `BING_RELEASE_CHECKLIST.md` 跟踪 `Web` 与 `AI Performance`。
4. **GEO 与语义结构**：
   - `<html lang="zh-CN">`，全篇唯一 `<h1>`，问题型 `H2`/`H3` 绑定**实体 + 年份/意图**并带语义 `id` 锚点；数据对比用原生 `<table>`。
   - **前 30% 一句话总结**：`[实体]（[核验日期]）定位为[场景]，最低月付[价格]，支持[客户端]，但不适合[边界人群]。`（禁速度/稳定性断言）。
   - **FAQ 规范**：首句直给“是/否/数字”结论，第二句展开并附 `#anchor` 内链；**2026 年 5 月 7 日起 Google 已全面下线 FAQ 富结果**，`FAQPage` 仅作 GEO 语义标记。
   - **图片规范**：`<img>` 显式声明 `width`/`height` 与准确 `alt`；首屏 LCP 主图 `fetchpriority="high"` 且禁 `loading="lazy"`。

## 五、内容诚实度与内外链隔离
1. **数据诚实度**：`dataStatus` 严格区分 `vendor`（加「品牌资料显示」）与 `unverified`（显示「待核验」），未知不填 `0`；无第一手实测数据时锁定 `measured`，**不输出 `Review`/`Product` 评分类 Schema**，禁词扫描（`评测`/`实测`/`亲测`/`晚高峰`/`测速排行榜`/`review`）覆盖全链路。
2. **内外链隔离**：纯净技术教程禁商业品牌名、优惠码或 AFF；商业解析页反向互锁教程页；GitHub 禁放 AFF 外链；站内推广链接带 `rel="sponsored nofollow noopener noreferrer"`，附近标注：`含推广链接，通过链接注册可能为本站带来佣金。`

## 六、构建后自动化门禁分级
- **阻断级（Error）**：TDK 长度/唯一性/禁回落默认、Sitemap 双向完整性、五端斜杠一致、`<h1>` 唯一、`<html lang="zh-CN">`、自指向 `canonical`、JSON-LD 合法性、0 死链断图、`<img>` 宽高与 `alt`、首屏主图无 `lazy`、草稿隔离、`/go/*` 无 HTML 且 `_redirects` 合规、推广链接 `rel` 属性。
- **告警级（Warning）**：核验日期超 90 天、`<main>` 正文相似度检测、锚文本多样性、`_redirects` 条数接近上限、孤岛页（入站内链 `< 2`）、未实测禁词提示。
