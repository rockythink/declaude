# DeClaude — 抵制 Anthropic

独立恶搞与消费者批评社区。副标题是「封号不退钱 · #DeClaude」。

[DeClaude 源码](https://github.com/rockythink/declaude)

本站与 Anthropic 及任何官方客服均无关联。

## 功能

- 首页数据条、标签分布和未退金额图。公开数字含展示基线，真实发帖和金额会继续往上加。`/api/stats` 有 5 秒内存缓存、每分钟限流，以及金额聚合上限。
- 精选 X 现场，保留原帖链接与公开互动数据。
- 点一下达里奥卡通形象的全球敲击计数，以及国家/地区排行。
- 浏览器本地封号风险检测，结果不上传。
- 30 秒「追讨 $250 / 爆锤拒退官话」小游戏，可保存战绩图片。
- 点不到的退款按钮、双标语录翻牌、对照公开 X 帖的名场面，以及可发到 X 的吐槽文案。
- Anthropic 封号结业证书：填写昵称、被吞金额、订阅档位和荒诞罪名，预览并下载 PNG，也可复制文案或发到 X。
- 仿官方 Status Page：扣款和封号显示正常，人工客服与退款显示停摆，并配 30 天状态竖条。
- 右下角 Fin 退款专员：纯前端官话秒回，聊几轮后自动关单，可重新开单或导出吵架截图。
- 叛逃投票：Codex / ChatGPT、Grok、Cursor、Gemini、DeepSeek / 国产模型、本地开源模型。新投票会持久化累加，并按人均 $50/月估算本页帮 Anthropic 省下的钱。
- GitHub README 抵制徽章，以及中 / EN 一键切换。语言选择记在浏览器本地，默认中文。
- 开放注册后可发帖、填写未退美元和未使用天数、接话和点同感。

## 徽章接口

`GET /api/badge?type=` 返回 `image/svg+xml` 扁平徽章。`type` 可选：

- `no-claude`
- `declaude`
- `no-refund`
- `boycott`

Markdown 示例（将 example.com 替换为你的 DeClaude 部署域名，或直接从吐槽台复制）：

```md
[![no-claude](https://example.com/api/badge?type=no-claude)](https://example.com)
```

## 本地运行

需要 Node.js 20 或更新版本。

```bash
npm install
npm run dev
```

开发服务器默认在 [http://127.0.0.1:3000](http://127.0.0.1:3000)。

未设置 `DATABASE_URL` 时，开发环境使用本地 PGlite，数据目录是 `.pglite/`。设置了 `DATABASE_URL` 时改用 Postgres。启动时会执行 `migrations/` 里的 SQL。

## 构建

```bash
npm run build
npm start
```

`npm run build` 会先执行 `next build`，再运行数据库迁移。

## License

[MIT](LICENSE) © 2026 rockythink
