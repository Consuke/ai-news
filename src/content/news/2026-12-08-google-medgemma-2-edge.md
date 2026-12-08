---
title: "Google、医療向けオープンモデル「MedGemma 2」をオンデバイス対応 — E4B版をGoogle AI Edgeで完全オフライン実行"
date: 2026-12-08
company: google
category: open-weights
importance: medium
summary: "Googleは、Gemma 4をベースにした医療AI開発向けのオープンモデル「MedGemma 2」のE4B版をGoogle AI Edgeに対応させた。量子化により約4〜5GBのメモリで動き、スマートフォンやノートPCで完全にオフラインで実行できる。"
sources:
  - name: "Google Developers Blog: Bringing Health AI to the Edge with MedGemma 2"
    url: "https://developers.googleblog.com/bringing-health-ai-to-the-edge-with-medgemma-2/"
tags: ["MedGemma 2", "Gemma 4", "オンデバイスAI", "医療AI", "LiteRT-LM"]
---

## 概要
Googleは、医療AI開発者向けのオープンモデル「MedGemma 2」の公開にあわせて、MedGemma 2 E4B を Google AI Edge で端末上で動かせるようにしました。
MedGemma 2 は Gemma 4 をベースにしており、ツールを使う多段階の医療AIワークフローを作れるよう設計されています。従来の MedGemma は1,000万回以上ダウンロードされたとしています。

## 主なポイント
- **省メモリ**: 混合精度（4/8ビット）の量子化で、アクティブメモリ約4〜5GBで動作する。8GB以上のGPU、またはメモリ12GB以上のスマートフォンやノートPCで動く。
- **完全オフライン**: 通信環境が不安定な地方の診療所や、資源の限られた病院での利用を想定している。
- **すぐ試せる環境**: 変換済みの `.litertlm` 形式のモデルを Hugging Face の LiteRT Community Hub で公開した。Android、iOS、デスクトップ、Web（WASM）に1つのファイルで展開できる。
- **デモ**: Google AI Edge Gallery アプリに、端末内に保存した資料を EmbeddingGemma 2 で検索し、出典を示して答えるオフラインのデモを追加した。
- **ファインチューニング**: 独自データでの学習、量子化、変換までを行う Colab ノートブック4本を Apache 2.0 で公開した。
- **利用規約**: モデルの重みには HAI-DEF（Health AI Developer Foundations）の利用規約が適用され、ダウンロード前に同意が必要。

## 提供状況
- MedGemma 2 E4B（LiteRT-LM 形式）: Hugging Face で公開中
- MedGemma 2 本体の公開日や詳しい性能は Google Research ブログで発表されている（今回の調査ではこのページを取得できなかった）
