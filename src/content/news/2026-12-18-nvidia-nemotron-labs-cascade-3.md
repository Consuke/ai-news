---
title: "NVIDIA、エージェント型コーディング向けのオープンモデル「Nemotron-Labs Cascade-3」を公開 — 30B（アクティブ3B）のMoE"
date: 2026-12-18
company: nvidia
category: open-weights
importance: medium
summary: "NVIDIAが、エージェント型のコーディングに特化した小型のオープンモデル「Nemotron-Labs Cascade-3-30B-A3B」をHugging Faceで公開した。総パラメータ300億、アクティブ30億のMoEモデルで、約100万件の学習環境とタスクで鍛えた。同規模のモデルの中で最高クラスのコーディング能力をうたう。"
sources:
  - name: "Hugging Face: nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
    url: "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
tags: ["Nemotron", "オープンウェイト", "コーディング", "エージェント", "MoE"]
---

## 概要
NVIDIAは、エージェント型のコーディングに特化したオープンモデル「Nemotron-Labs Cascade-3-30B-A3B」を Hugging Face で公開しました。
総パラメータ300億、推論時に使うアクティブパラメータ30億の MoE モデルで、同規模で最高クラスのエージェント型コーディング能力を持つとしています。
これまでの Nemotron-Cascade と Cascade-2 の取り組みを発展させたモデルです。

## 主なポイント
- **学習方法**: ソフトウェア開発、ターミナル操作、フロントエンド開発、サイバーセキュリティ、3D制作の分野で、約100万件の学習環境とタスクを作った。Cascade RL と呼ぶ強化学習と、複数分野にまたがるオンポリシー蒸留（MOPD）で学習させた。
- **ベースモデル**: Cascade-2 と同じ「NVIDIA-Nemotron-3-Nano-30B-A3B」のベースモデルから事後学習した。
- **ベンチマーク**: SWE Verified 75.7、SWE Multilingual 73.1、Terminal Bench 2.1 85.3、NL2Repo 55.6、CyberGym 74.5、AIME26 93.8。NL2Repo と CyberGym では、比較対象の Qwen 系などのモデルを上回った。一方、HLE（ツールなし）は15.4で、比較対象より低い。
- **仕様**: コンテキスト長は約100万トークン。考えてから答える思考モードと、すぐ答える通常モードを切り替えられる。vLLM での実行手順も公開している。

## 提供状況
Hugging Face で重みを公開しています。ライセンスは「OpenMDW License Agreement 1.1」です。
