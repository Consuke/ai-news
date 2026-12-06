---
title: "Anthropic、事前学習の損失曲線を初公開 — Jared Kaplan氏が「フロンティアAIの進歩のペース配分」に損失を使う利点と限界を論じる"
date: 2026-12-04
company: anthropic
category: research
importance: medium
summary: "AnthropicのJared Kaplan氏が、同社の事前学習損失（pretraining loss）の推移を公開し、AIの進歩のペースを抑える指標として損失を使う案の利点と欠点を論じた。今年リリースしたClaudeモデルの多くは学習計算量が1e26 FLOPs未満だったことも明かした。"
sources:
  - name: "Anthropic: Measuring model capabilities for pacing the frontier"
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
tags: ["スケーリング則", "事前学習", "AI安全性", "Jared Kaplan"]
---

## 概要
Anthropic の Jared Kaplan 氏が、同社の事前学習損失（pretraining loss）の推移を公開する記事を発表しました。
きっかけは、OpenAI のチーフサイエンティスト Jakub Pachocki 氏が先月、GPT-3.5 以降の事前学習損失の推移を公開し、各社が損失などに基づく「共通の上限」を決めてAIの進歩のペースを抑えることを提案したことです。Kaplan 氏は、各社がこうしたデータを共有することはめったにないとしたうえで、これに応える形で Anthropic の損失曲線を公開しました。

## 主なポイント
- **損失曲線の公開**: Claude 1 から最新の社内モデルまでの事前学習損失の推移を、OpenAI の曲線と並べて示した。測定に使ったデータセットが違うため、両社の数値どうしは比較できないとしている。
- **損失を上限の指標にする場合の3つの欠点**:
  1. 強化学習（RL）など、事前学習の外での進歩を反映しない。例として、GPT-4o・o1・o3 は損失がほぼ同じなのに、Anthropic の能力指標 AECI では127 → 142.5 → 149と上がっている。
  2. 損失は意図的に悪く見せることができ、モデルを弱くせずに数値を操作できてしまう。
  3. 事前学習だけを制限すると、各社が RL の規模を拡大する方向に動き、かえって危険になりうる。
- **利点も認める**: 損失は能力を幅広く1つの数値で表せる。ベンチマークのように飽和しにくい。RL を始める前に測れるので、モデルの強さを事前に予測するのに役立つ。
- **学習計算量**: 今年 Anthropic がリリースした Claude モデルの多くは、能力の最先端を更新したものも含めて、1e26 FLOPs 未満の計算量で学習されたとしている。
- Kaplan 氏は、人間の監督なしの再帰的な自己改善は避けなければならないとし、進歩のペースを抑えるための共通の指標づくりで他社と協力したいとしている。

## 補足
- 記事では、損失に加えて総合的な能力指標（Epoch Capabilities Index など）や、早い段階での直接的な能力測定を組み合わせることを提案している。
