---
title: "Google DeepMind、リアルタイム音楽伴奏モデル「Magenta RealTime 3」をオープンモデルとして公開"
date: 2026-12-08
company: google
category: open-weights
importance: medium
summary: "Google DeepMindが、入力された演奏音声に合わせて伴奏をリアルタイムに生成するオープンな音楽生成モデル「Magenta RealTime 3」を公開した。中核は23億パラメータのストリーミング型エンコーダー・デコーダーで、重みはCC BY 4.0、コードはApache 2.0で提供される。"
sources:
  - name: "Hugging Face: google/magenta-realtime-3"
    url: "https://huggingface.co/google/magenta-realtime-3"
tags: ["Magenta RealTime", "音楽生成", "オープンモデル", "Google DeepMind"]
---

## 概要
Google DeepMind は、リアルタイムで音楽を生成するオープンモデル「Magenta RealTime 3」を Hugging Face で公開しました。
Magenta RealTime 1・2 と同じく、音楽の音声をリアルタイムに流し続けて生成する「ライブ音楽モデル」です。今回は、入力された演奏音声に合わせて、同期した伴奏をその場で生成することに重点を置いています。用途は、端末上でのリアルタイム伴奏です。

## 主なポイント
- **構成**: 3つの要素で構成される。
  - SpectroStream：音声をトークンに変換し、生成したトークンを48kHzのステレオ音声に戻す
  - MusicCoCa：テキストや音声のスタイル指定を埋め込みに変換する
  - 23億パラメータのエンコーダー・デコーダー型 Transformer：伴奏を生成する
- **前モデルとの違い**: 主な違いは言語モデル部分。エンコーダーがユーザーの音声トークンを受け取り、デコーダーが伴奏の音声トークンを出力するストリーミング型になった。
- **文脈の長さ**: アテンションは直前50フレーム（2秒）までを参照する。
- **ライセンス**: コードは Apache 2.0、モデルの重みは CC BY 4.0。生成物についてGoogleは権利を主張しない。

## 提供状況
- 重み: Hugging Face（google/magenta-realtime-3）
- コード: GitHub（magenta/magenta-realtime）
