# DeClaude × Grok 每日收录

Grok 在站外发现公开帖子。网站仅接受链接，向 X 官方 oEmbed 核对 ID、作者和正文中的独立标签 #DeClaude，大小写不限。官网不使用付费搜索，也不会替作者发帖。仅提到 DeClaude 或链接里带标签都不够。编辑精选继续单独维护。

## 调用

向 https://declaude.wtf/api/x/import 发送 POST，使用 Content-Type: application/json。自动化客户端请设置能标识自身的 User-Agent（例如 DeClaude-Grok/1.0），默认 Python-urllib 请求实测会触发 Cloudflare 1010。单条公开入口无需账号或密钥，每个来源 IP 每小时最多 12 次，包含复核请求。勿绕过限流。

```json
{"urls":["https://x.com/作者用户名/status/真实数字ID"]}
```

批量模式可选。站点和 Bot 的私密配置中均设置同一个专用随机 X_IMPORT_TOKEN 后，Bot 通过 Authorization: Bearer <X_IMPORT_TOKEN> 请求，每批 1–12 条，每小时 120 次。未配置时带凭据会得到 401。切勿在对话、仓库、URL 或日志中写入凭据。无需 X 密钥、数据库连接或部署权限。

返回 results 数组与输入顺序一致，id 是字符串。HTTP 200 仍要逐项检查 status。

- indexed 表示已收录或刷新。同一 ID 只保留一条。
- duplicate 表示同批重复，skipped 表示未写入，例如被编辑隐藏。不要重试。
- missing_tag、invalid_url、unavailable 分别表示缺少标签、链接格式不对、原帖不可访问。不要伪造内容补录。
- retry 表示上游未能核验。稍后退避重试，不能当成已收录。
- HTTP 400 检查 JSON 和批量大小，401 检查凭据，429 遵守 Retry-After。5xx 可重试。每次请求预留 30 秒。

## 每日流程

1. 按发帖时间从上次成功位置向前重叠 24 小时搜索 #DeClaude。保留有独立正文的引用和跟进，剔除纯转发、垃圾广告、隐私泄露与重复 ID。只提交 HTTPS 原帖链接。不要修改 src/lib/x-posts.ts。
2. 每天至少一次向同一接口提交 {"refresh":true}。每次由服务器取最早超过 18 小时未复核的 1 条或授权批次 12 条。反复调用到 results 为空，受限时保留待办。建议每 6 小时运行一次复核，减少过期空窗。若队列超过公开额度，先安排分时续跑或启用独立批量凭据。
3. 最近 24 小时核验成功的链接才在动态区展示。标签消失、404 或 410 会移除索引。短暂失败保留原核验时间，30 分钟内跳过自动复核。可用 GET /api/x/posts?topic=refund&limit=6&offset=0 回查。topic 可选 refund、ban、privacy、other，语言可按 lang 过滤。默认最新优先，limit 上限 100。只存链接索引与分类，不同步原文、互动数字或个人退款金额。
4. 保存失败队列和上次成功游标，按状态汇总。不可把 indexed 次数当作新增数。日常只调用 HTTP，不需要 git push 或部署。切勿把自动发现宣称为完整覆盖。

## 合并及验收

- 合并最新 main 到 SEO 工作分支，保留首页 XCampaign、十个议题的 /reading?issue=...&lang=...、/api/issue-card/[id] 以及页面级分享元数据。保留 /archive 和存量退款只读页。/register、/login、/refunds/new 均重定向到 /#join，不列入 sitemap。不要恢复账户或发帖写接口。
- 保留 009、010 两个迁移，确保 SEO 脚本不重复提供同一路径的 robots.txt。允许 Twitterbot 获取页面和卡片。
- 先运行 node scripts/check-x-import.cjs，再隔离运行 npm run build（构建脚本会在已配置数据库时执行迁移）。部署后检查 GET /api/x/posts 及标签核验，禁止用模拟帖子填充生产库。

## 站点侧定时复核

主分支的 GitHub Actions 每小时第 23 分钟检查待复核队列，每轮最多 12 次单条请求，遇空停止。只复核已收录链接，不会搜索新帖。Grok 仍负责每日发现新帖，通过导入接口提交，并在量大时通过授权批量接口处理积压。临时失败会令工作流标红，下一轮按原复核时间重新检查。可在 Actions 手动运行 Recheck indexed X links 验证链路。
