# Bing 发布与监测清单

所有排名结论必须以 Bing Webmaster Tools 的发布后实际数据为准；代码检查、抓取成功或 IndexNow 接收都不等于排名提升。

## 发布前门禁
- [ ] `npm run gate:all` 全部通过（`_redirects`、SEO 严格门禁、死链断图、SSOT 内容健康度）。
- [ ] `sitemap.xml` 仅包含返回 200 的规范 URL，且已发布页面 100% 覆盖，`<lastmod>` 为真实 `dateModified`。
- [ ] `robots.txt` 放行 `bingbot` 与搜索类 AI 爬虫，屏蔽 `/go/`，未误拦 CSS/JS。
- [ ] IndexNow 推送本次新增、修改、重定向源及已删除（404/410）URL。

## 发布后 Bing Webmaster Tools 核查
- [ ] **Sitemaps**：确认发现 URL 数量与本次构建一致。
- [ ] **IndexNow**：抽查提交批次与返回状态。
- [ ] **URL Inspection**：检查首页、`/recommendations/`、`/tutorials/` 与单篇解析页（Live URL 无 SEO/GEO 问题）。
- [ ] **Search Performance & AI Performance (Beta)**：按第 3、7、14、28 天记录点击、展现、CTR 与 Copilot/Bing AI 引用情况。
