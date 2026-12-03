# AI News Watch — 運用手順（Claude 向け）

このリポジトリは生成AIニュースサイト（Astro / Cloudflare Pages）です。
`main` へ push すると Cloudflare Pages が自動でビルド・公開します。
定期実行（JST 5:15 / 11:15 / 20:15）で起動されたら、以下の手順で更新してください。

## 1. 準備
- `npm ci`（node_modules が無い場合）
- `data/seen.json` を読み、既に検討済みのURLを把握する（`lastRun` が前回実行日時）。
- `data/sources.json` が監視対象の会社と情報源の一覧。

## 2. 調査
- 各社の情報源（RSSがあればRSS優先）を確認し、**前回実行以降（目安: 直近48時間）** の発表を探す。
- ページ取得は WebFetch を使う。WebFetch がホスト解決エラー（ENOTFOUND）等で失敗する場合は
  `curl -sL -A 'Mozilla/5.0' <URL>` で取得してテキスト化する（環境の許可ホストは curl 経由で有効）。
- 公式ページが取得できない場合は Web 検索で補う（`<会社名> announces` / 公式X / Hugging Face の新規リポジトリなど）。
  ただし**記事の出典は必ず公式の一次情報**（公式ブログ・リリースノート・公式ドキュメント・公式HFリポジトリ）にする。
  報道記事しか無い場合は掲載しない（または公式発表が出るまで待つ）。
- 監視対象外でも大きな発表（新興ラボのフロンティアモデル等）は掲載してよい。その場合は `data/sources.json` に会社を追加する。

## 3. 掲載基準（「大きな更新」）
掲載する:
- 新モデルの発表・一般提供（クラウド / オープンウェイト問わず）、主要モデルのメジャーアップデート
- API の重要な機能追加・廃止、価格改定、レート制限やコンテキスト長の大きな変更
- 主要製品（ChatGPT, Claude, Gemini, Copilot, Bedrock 等）の大きな新機能
- 重要な研究成果・技術レポート、安全性ポリシーの重要な変更、大型提携・買収

掲載しない:
- 細かなバグ修正、小規模なUI変更、事例紹介・顧客インタビュー、イベント告知、採用情報、地域限定の小さな展開
- 既存記事と同じ発表（続報で重要な新事実がある場合のみ既存記事を更新）

**掲載基準を満たす新情報が無ければ、記事は作らない。** その場合も `data/seen.json` の `lastRun` だけを更新して commit するのではなく、
**何もcommitせずに終了する**（無駄なデプロイを避けるため）。ただし検討して不掲載とした重要そうなURLが多数ある場合のみ seen.json を更新してよい。

## 4. 記事の書式
- パス: `src/content/news/YYYY-MM-DD-<company>-<slug>.md`
  - 日付は公式発表日を**日本時間に換算した日付**（RSSの pubDate や記事の公開時刻から換算。時刻が不明なら公式記載の日付）。`<company>` は `data/sources.json` の id。`<slug>` は英小文字・数字・ハイフン。
- frontmatter（スキーマは `src/content.config.ts`）:

```markdown
---
title: "OpenAI、GPT-X を発表 — 推論性能と価格を大幅改善"
date: 2026-12-03
company: openai          # data/sources.json の id
category: model-release  # model-release | open-weights | api | pricing | product | research | partnership | policy
importance: high         # high（業界的に重要）| medium
summary: "120字前後の日本語要約。何が・いつから・誰向けに、を一文〜二文で。"
sources:
  - name: "OpenAI: Introducing GPT-X"
    url: "https://openai.com/index/introducing-gpt-x/"
tags: ["GPT-X", "推論モデル"]
---

## 概要
（3〜5文）

## 主なポイント
- 箇条書きで 3〜6 点（数値・提供範囲・価格・提供開始日など、出典で確認できる事実のみ）

## 提供状況
- 誰が・どこで・いつから使えるか（API名、モデルID、プラン、リージョンなど）
```

- 本文は日本語。**出典に書かれていない数値や推測は書かない。** 不明な点は「公式発表では明らかにされていない」と書く。
- 1つの発表につき1記事。同じ日に同じ会社の別発表があれば別記事にする。

## 5. seen.json の更新
記事化したURL、および検討して不掲載にしたURLを追記する:
```json
{ "url": "https://...", "company": "openai", "date": "2026-12-03", "status": "published", "article": "2026-12-03-openai-gpt-x" }
{ "url": "https://...", "company": "google", "date": "2026-12-02", "status": "skipped", "reason": "小規模な事例紹介" }
```
`lastRun` を実行日時（ISO 8601, +09:00）に更新する。

## 6. 検証と反映
1. `npm run check`（validate + astro build）が成功することを確認。失敗したら修正する。直せない記事は削除する。
2. `git add -A && git commit -m "news: <日付> <主な見出し>（N件）"`
3. `git push origin main`（ネットワークエラー時は最大4回まで間隔をあけて再試行）

## 禁止事項
- 出典URLの無い記事、存在を確認できないURLの記載
- 既存記事の無断削除（誤報の訂正のみ可。その場合は本文末尾に「訂正」を明記）
- サイトのコード・設定の変更（定期実行では記事と data/ の更新のみ行う）
