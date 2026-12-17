---
title: "Mistral、オープンモデル「Mistral 5」のNanoとFlashをプレビュー公開 — NVIDIAと共同開発、Nanoは1枚のGPUで動作"
date: 2026-12-17
company: mistral
category: open-weights
importance: high
summary: "Mistral AIが、NVIDIAと共同開発した新しいオープンウェイトモデル「Mistral 5」シリーズ（愛称NemoChonk）のNano（95B、アクティブ7B）とFlash（422B、アクティブ24B）をプレビュー公開した。いずれも100万トークンのコンテキストに対応する。Hugging Faceで重みを公開し、APIでも低価格で提供する。"
sources:
  - name: "Mistral AI: Mistral 5. Nano and Flash"
    url: "https://mistral.ai/news/mistral-5/"
  - name: "Hugging Face: mistralai/NemoChonk-Flash-422B-A24B-Preview"
    url: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
  - name: "Hugging Face: mistralai/NemoChonk-Nano-95B-A7B-Preview"
    url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
tags: ["Mistral 5", "NemoChonk", "オープンウェイト", "NVIDIA", "MoE"]
---

## 概要
Mistral AIは、新しいモデルシリーズ「Mistral 5」（愛称 NemoChonk）として、「Mistral 5 Nano」と「Mistral 5 Flash」のプレビュー版を公開しました。
NVIDIA と「Nemotron Coalition」の枠組みで開発し、事前学習は Mistral と NVIDIA の Nemotron チームが共同で、事後学習は Mistral が担当しました。
同社は、サイズに対して性能が最も高いオープンモデルだとしています。

## 主なポイント
- **Mistral 5 Nano**: 総パラメータ952億、アクティブ67億の MoE モデル。一般的な最先端モデルの約10分の1の大きさで、NVIDIA Hopper の GPU 1枚（H100 または H200）で動かせる。同社は、今あるオープンモデルの中で価格あたりの性能が最も高いとしている。
- **Mistral 5 Flash**: 総パラメータ4221億、アクティブ241億。Artificial Analysis Intelligence Index で40.4を記録し、DeepSeek、GLM、Qwen の最新モデルに、より小さいサイズで並ぶとしている。米国製のどのオープンウェイトモデルよりも明らかに高性能だとも主張した。
- **共通仕様**: コンテキスト長は100万トークン。テキストと画像を入力でき、出力はテキスト。推論の深さを Low、High、Max の3段階で選べる（既定は High）。約50言語に対応する。
- **サイバー防御**: Nano は、Artificial Analysis Cyber Index の防御タスクで、28倍の大きさのモデルと並んでオープンモデル最高のスコアだった。悪意あるサイバー関連の依頼への拒否率は、複数のベンチマークで暫定97.7〜100%と、同社で最も安全なモデルだとしている。外部のレッドチーミングは続いており、追加の安全性評価は1月初めに公表する予定。

## 提供状況
- **オープンウェイト**: Hugging Face で公開。ライセンスは MIT を修正した「Mistral 5 Ecosystem Open-Weight License」で、商用・非商用とも使える。ただし、モデルを提供するサービス事業者と、年間売上10億ドル超の組織は別途契約が必要。
- **API 価格（プレビュー）**: 100万トークンあたり、Flash は入力0.21ドル、キャッシュ入力0.025ドル、出力0.60ドル。Nano は入力0.105ドル、キャッシュ入力0.0125ドル、出力0.30ドル。
- **その他**: Mistral のプラットフォームと OpenRouter で使え、Mistral Vibe の有料ユーザー全員も利用できる。
