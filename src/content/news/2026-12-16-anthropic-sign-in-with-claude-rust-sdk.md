---
title: "Anthropic、「Sign in with Claude」をベータ公開 — Claudeアカウントで外部サービスにログイン、Rust SDKも公開ベータに"
date: 2026-12-16
company: anthropic
category: api
importance: medium
summary: "Anthropicが、開発者のアプリやWebサイト、コネクターに「Claudeでログイン」を追加できる機能をベータ公開した。Claude Consoleから申請なしでアプリを作成できる。あわせて、Rust向けの公式SDKを公開ベータにし、OpenTelemetryでのデータ送信機能を正式版にした。"
sources:
  - name: "Claude Platform release notes"
    url: "https://platform.claude.com/docs/en/release-notes/overview#december-16-2026"
  - name: "Claude Platform Docs: Sign in with Claude"
    url: "https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude"
tags: ["Sign in with Claude", "OAuth", "Rust SDK", "Claude API", "コネクター"]
---

## 概要
Anthropicは、利用者が自分の Claude アカウントで外部のアプリや Web サイトに登録・ログインできる「Sign in with Claude」をベータとして公開しました。
開発者は Claude Console から、事前の申請なしでログイン用のアプリを作成できます。
同じ日に、Claude API を Rust から呼び出せる公式 SDK の公開ベータも始めました。

## 主なポイント
- **仕組み**: Claude Platform OAuth を使い、OpenID Connect の認可コードフローに PKCE を組み合わせて認証する。Anthropic が OpenID プロバイダーになる。開発者が受け取るのは、利用者が承認した名前とメールアドレスだけで、Claude の認証情報は渡らない。
- **権限の範囲**: ログインを承認しても、アプリが利用者に代わって Claude を使ったり、料金を請求したりはできない。アプリ内の Claude 利用料を利用者に払ってもらうには、別機能の「Linked billing」を使う。
- **コネクターからの登録**: 認証済みのコネクターを Claude 内で追加するときに「Continue with Claude」を表示し、そのままサービスのアカウントを作れるようにできる。この表示は、Anthropic に依頼して有効にしてもらう必要がある。
- **公開までの流れ**: 新しいアプリは最大10人のテストユーザーで試験し、その後公開を申請して Anthropic の審査を受ける。
- **Rust SDK**: 型付きのリクエストとレスポンス、ストリーミング、構造化出力、リトライ、ページング、OpenTelemetry によるトレースに対応する。`cargo add anthropic` で導入できる。Amazon Bedrock、Google Cloud、Microsoft Foundry 経由でも使える。バージョン1.0までは、マイナーリリースで互換性のない変更が入る可能性がある。
- **OpenTelemetry 送信の正式版**: OpenTelemetry へのデータ送信がベータを終え、送信先を設定する API にベータ用ヘッダーが不要になった。

## 提供状況
Sign in with Claude はベータで、仕様が変わる可能性があり、本番利用には向かない場合があるとしています。Rust SDK は crates.io で公開ベータとして提供中です。
