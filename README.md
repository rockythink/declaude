# UnClaude — 抵制 Anthropic

独立恶搞与消费者批评社区。副标题是「封号不退钱 · #DeClaude」。

Live: [https://unclaude.apps.grok.bot](https://unclaude.apps.grok.bot)

本站与 Anthropic 及任何官方客服均无关联。

## 功能

- 首页数据条、标签分布和未退金额图。公开数字含展示基线，真实发帖和金额会继续往上加。
- 精选 X 现场，保留原帖链接与公开互动数据。
- 点一下达里奥卡通形象的全球敲击计数，以及国家/地区排行。
- 浏览器本地封号风险检测，结果不上传。
- 30 秒「追讨 $250 / 爆锤拒退官话」小游戏，可保存战绩图片。
- 点不到的退款按钮、双标语录翻牌、对照公开 X 帖的名场面，以及可发到 X 的吐槽文案。
- 开放注册后可发帖、填写未退美元和未使用天数、接话和点同感。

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
