---
title: "Anthropic、Claude Sonnet 4.5をClaude APIで提供終了 — Sonnet 5.5への移行を推奨"
date: 2026-11-30
company: anthropic
category: api
importance: medium
summary: "AnthropicはClaude APIでClaude Sonnet 4.5（claude-sonnet-4-5-20250929 / claude-sonnet-4-5）の提供を終了し、Claude Sonnet 5.5への移行を案内した。同日、Claude Opus 4.8のfast modeも廃止された。"
sources:
  - name: "Claude Platform Release Notes (November 30, 2026)"
    url: "https://platform.claude.com/docs/en/release-notes/overview#november-30-2026"
tags: ["Claude", "Sonnet 4.5", "モデル廃止", "Claude API"]
---

## 概要
Anthropicは2026年11月30日、Claude API における Claude Sonnet 4.5 の提供を終了しました。
対象のモデルIDは `claude-sonnet-4-5-20250929` と `claude-sonnet-4-5` です。Anthropicは Claude Sonnet 5.5 へのアップグレードを案内しています。

## 主なポイント
- Claude Sonnet 4.5（`claude-sonnet-4-5-20250929`, `claude-sonnet-4-5`）が Claude API で利用できなくなった。
- 移行先として Claude Sonnet 5.5 が推奨されている。
- 同日、Claude Opus 4.8 の fast mode も廃止された。
- Claude Enterprise Analytics API に、ベータ提供中の新しいプロジェクト機能の日次利用状況を返すエンドポイント（`GET /v1/organizations/analytics/projects`）が追加された。

## 提供状況
- Sonnet 4.5 を使っているアプリケーションは、モデルIDを Sonnet 5.5 に切り替える必要がある。
- Amazon Bedrock や Google Cloud など他のプラットフォームでの扱いは、このリリースノートでは明らかにされていない。
