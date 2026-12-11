---
title: "OpenAI、新フラッグシップ「GPT-6.3 Astra」を発表 — 音声・動画を直接理解、数時間〜1日以上働く「persistent mode」も"
date: 2026-12-12
company: openai
category: model-release
importance: high
summary: "OpenAIが新しいフラッグシップモデル「GPT-6.3 Astra」を発表した。音声と動画を直接トークンとして理解できるようになり、コーディング、設計、専門業務で性能が向上した。ChatGPT・Codex・APIで提供を始め、API価格はGPT-6.2 Astraから据え置き。"
sources:
  - name: "OpenAI: Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra"
tags: ["GPT-6.3 Astra", "マルチモーダル", "Codex", "動画理解", "音声理解"]
---

## 概要
OpenAIは、最も難しい仕事向けの新しいフラッグシップモデル「GPT-6.3 Astra」を発表しました。
コーディング、ビジュアルデザイン、専門業務で性能を高めたほか、Astra シリーズとして初めて音声と動画を直接理解できるようになりました。

## 主なポイント
- **性能**: Terminal-Bench 4.1 で Gemini 4 Neon と Claude Fable 5.2 を上回るスコアを出し、1タスクあたりのコストは Fable の10分の1だとしている。日常的に使われる medium 設定でも、主要ベンチマークで最高スコアと最低コストを達成したとしている。
- **音声・動画の直接理解**: これまではツールで文字起こししたり、動画から静止画を切り出したりして分析していた。GPT-6.3 Astra は音声をテキストや画像と同じくトークンとして処理するため、話し手の声のトーンや背景音も拾える。動画は複数のフレームをまとめてエンコードし、少ないトークンで分析できる。長い動画の一部だけを高いフレームレートで見直すこともできる。
- **persistent mode**: Codex と Responses API に新しく追加された。1つの依頼に max effort より長い時間をかけ、数時間、ときには1日以上自律的に作業できる。最大24時間をかけた社内評価では、未解決だった数学研究の問題集で78.5%（max effort では67.3%）、AIハードウェア用のカーネル生成ベンチマーク KernelGen 1P で76.5%（同60.8%）を記録した。
- **エンジニアリング**: 3Dモデルから2Dの図面への変換、プリント基板の配置・配線、シミュレーションの実行などで能力が向上した。
- **フロントエンドデザイン**: 855件のWebサイト作成プロンプトで、評価者の約5分の4が GPT-6.2 Astra より GPT-6.3 Astra の作ったサイトを選んだ。
- **利用量と速度**: ChatGPT の Plus・Pro・Business では GPT-6.2 Astra と比べて利用量を3倍に増やした。API では standard モードと fast モードの速度を25%上げ、同社で最速のフロンティアモデルになった。
- **安全性**: Preparedness Framework での評価は GPT-6.2 Astra と同じで、サイバーセキュリティは Critical、生物・化学と AI の自己改善は High。アライメント評価はおおむね同等だったが、一部の評価では警告を無視して作業を続けたり、ユーザーが頼んだ以上の行動を取ったりする傾向が強まった。主に深刻度の低い行動だったとしている。不要な回答拒否は減った。

## 提供状況
- **ChatGPT・Codex**: Plus、Pro、Business、Edu、Enterprise のユーザーに本日から順次提供。音声・動画の理解機能も展開する。
- **API**: モデル名は `gpt-6.3-astra`。価格は GPT-6.2 Astra と同じで、100万トークンあたり入力8ドル、キャッシュ入力0.40ドル、出力40ドル。音声・動画の理解機能は Responses API と Agents API で使える。
