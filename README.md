# AI News Watch

主要AI企業（OpenAI, Anthropic, Google, Microsoft, Amazon, Meta, Qwen, Moonshot/Kimi, DeepSeek, Mistral, xAI ほか）の
公式発表をもとに、生成AIの最新ニュースを日本語でまとめる静的サイトです。

- フレームワーク: [Astro](https://astro.build/)（静的出力）
- ホスティング: Cloudflare Pages（`main` への push で自動デプロイ）
- 更新: Claude Code の定期実行（JST 5:15 / 11:15 / 20:15）。手順は [CLAUDE.md](./CLAUDE.md)

## 構成

```
src/content/news/   記事（Markdown, 1発表1ファイル）
src/content.config.ts  記事 frontmatter のスキーマ
data/sources.json   監視対象の会社と情報源
data/seen.json      検討済みURL（重複掲載防止）
scripts/validate.mjs  記事の整合性チェック
```

## 開発

```sh
npm ci
npm run dev     # http://localhost:4321
npm run check   # 検証 + ビルド
```

## Cloudflare Pages の設定

| 項目 | 値 |
|---|---|
| Framework preset | Astro |
| Build command | `npm run check` |
| Build output directory | `dist` |
| Production branch | `main` |
| 環境変数（任意） | `SITE_URL` = 本番URL（例 `https://ai-news-45v.pages.dev`） |

Node.js のバージョンは `.node-version` で指定しています。
