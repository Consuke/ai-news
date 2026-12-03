---
title: "Gemini API、会話の途中でシステム指示とツールを更新可能に — プロンプトキャッシュを維持したまま"
date: 2026-12-04
company: google
category: api
importance: medium
summary: "Gemini APIのInteractions APIで、会話の途中でシステム指示や関数ツールを変更できる「system_input」がプレビュー提供された。これまでの会話のプロンプトキャッシュを無効にせずに、エージェントのルールや権限を切り替えられる。"
sources:
  - name: "Google: Introducing mid-conversation instructions in the Gemini API"
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/"
tags: ["Gemini API", "Interactions API", "プロンプトキャッシュ", "エージェント"]
---

## 概要
Googleは、Gemini API の Interactions API で、会話の途中にシステム指示やツールを変更できる機能をプレビューとして公開しました。
長時間動くエージェントでは途中でルールや権限が変わることがありますが、これまではシステム指示やツールを書き換えるとプロンプトキャッシュが無効になり、会話履歴をすべて処理し直す必要がありました。

## 主なポイント
- 各ターンで `user_input` の直前に `system_input` ステップを1つ送れる。テキストの指示、ツールの更新、またはその両方を含められる。
- `system_input` はトップレベルのシステム指示と同じ権限を持ち、ユーザーメッセージより優先される。指示が食い違う場合は、より新しい指示が優先される。
- `system_input` は会話の末尾に追加されるため、それより前のトークンは変わらず、キャッシュがそのまま使われる。
- ツールは `added_tools` / `removed_tools` で追加・削除する。同じステップに両方がある場合は削除が先に処理される。現時点で対象は関数ツールのみで、MCPサーバーのツールは対象外。
- Googleは、これらはあくまでモデルの振る舞いを導くための制御であり、関数呼び出しの認可はアプリケーション側で行うよう注意している。

## 提供状況
- Gemini API（Interactions API, `v1beta`）でプレビュー提供
