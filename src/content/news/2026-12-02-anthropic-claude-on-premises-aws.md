---
title: "AWSとAnthropic、Claudeを顧客データセンターで提供開始 — AWS AI Factories経由、Bedrock版Managed Agentsもプレビュー"
date: 2026-12-02
company: anthropic
category: partnership
importance: high
summary: "AWS AI Factories を通じ、Claude を初めて顧客自身のデータセンター内で推論できるようになった。あわせて、AWSが運用する「Claude Managed Agents for Amazon Bedrock」がプレビューとして提供開始された。"
sources:
  - name: "About Amazon: AWS and Anthropic bring Claude on-premises via AI Factories"
    url: "https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents"
  - name: "Claude Platform Release Notes"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
tags: ["Claude", "AWS", "Amazon Bedrock", "オンプレミス", "Managed Agents"]
---

## 概要
AWSとAnthropicは提携を拡大し、Claude のモデルを AWS AI Factories で提供すると発表しました。
これにより、Claude の推論を顧客自身のデータセンター内で実行できるようになります。Claude がオンプレミスで提供されるのは初めてです。
あわせて、Anthropic のエージェント基盤をAWSのマネージドサービスとして提供する「Claude Managed Agents for Amazon Bedrock」がプレビューとして公開されました。

## 主なポイント
- **AWS AI Factories**: AWSが顧客のデータセンター内に専用のAIインフラ（Trainium・NVIDIA GPUなど）を構築・運用する。顧客はスペースと電力を用意する。AWSリージョンと同じ Amazon Bedrock API で Claude を使える。
- **データの扱い**: プロンプトと出力を含む推論は、顧客のセキュリティ境界内で処理される。モデル提供元は顧客データにアクセスできず、AWSもモデル提供元も顧客データを学習に使わない。
- **対応モデル**: Claude Opus、Sonnet、Haiku、Fable。Claude Code や Claude Cowork も Bedrock 経由の設定で利用できる。
- **導入を検討している企業**: Akbank（トルコ）、Forlex（ブラジル）、Petrobras（ブラジル）など。
- **Claude Managed Agents for Amazon Bedrock**: エージェントの実行、メモリ、セッション履歴を Bedrock が管理する。ツールや実行コードは顧客のAWSアカウント内にとどまり、アクセスは AWS IAM で制御する。Anthropic のリリースノートでは、請求はAWS経由とされている。

## 提供状況
- Claude on AWS AI Factories: 発表時点で提供開始（AI Factories の導入が前提）
- Claude Managed Agents for Amazon Bedrock: プレビュー（Anthropic のリリースノートでは beta と表記）
