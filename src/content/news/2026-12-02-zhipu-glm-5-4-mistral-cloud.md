---
title: "Z.aiの新フラッグシップ「GLM-5.4」、Mistral Cloudで初日から提供 — Loop Transformer採用、100万トークン対応"
date: 2026-12-02
company: zhipu
category: model-release
importance: medium
summary: "Z.ai（Zhipu AI）のコーディング・エージェント向け新フラッグシップモデル「GLM-5.4」が、発表当日からMistral Cloudで使えるようになった。Z.aiのLoop Transformerアーキテクチャを使う初のモデルで、画像入力と最大100万トークンのコンテキストに対応する。"
sources:
  - name: "Mistral: GLM-5.4 is now available on Mistral Cloud, on day zero"
    url: "https://mistral.ai/news/glm-5-4"
tags: ["GLM-5.4", "Z.ai", "Mistral Cloud", "コーディングエージェント"]
---

## 概要
Mistralは、Z.ai のコーディング・エージェント向けの新しいフラッグシップモデル「GLM-5.4」を、発表当日から Mistral Cloud で提供すると発表しました。
Mistral Cloud は、Mistral 自身のモデルと一部の他社製オープンウェイトモデルを、欧州のインフラ上で1つのAPIから使えるサービスです。GLM-5.3 を使っている顧客は、同じAPIのまま新モデルに切り替えられます。

## 主なポイント
- **アーキテクチャ**: Z.ai の「Loop Transformer」を使う初のモデル。GLM-5 ベースモデルの28層を2回繰り返して使い、パラメータを増やさずにより深く推論できるとしている。
- **機能**: 思考モード、関数呼び出し、コンテキストキャッシュ、構造化出力、画像入力に対応。UIのスクリーンショットや構成図から作業を始められる。
- **コンテキスト**: 最大100万トークン。出力は最大12.8万トークン。
- **想定用途**: 大規模コードベースでの長時間のコーディングエージェント、計画・ツール呼び出し・自己チェックを行う多段階エージェント、画像から始めるコーディング。
- Mistral Cloud ではデータを保持しない設定（ゼロデータリテンション）、EUのエンドポイント、優先スループットで提供される。

## 提供状況
- Mistral Cloud: 提供中
- Z.ai 自身の提供状況や重みの公開については、この発表では触れられていない（Z.ai の公式ブログは今回の調査時点で取得できなかった）
