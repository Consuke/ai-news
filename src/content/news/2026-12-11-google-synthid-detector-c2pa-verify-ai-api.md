---
title: "Google、SynthID DetectorがC2PAコンテンツ認証情報に対応 — OpenAIやAppleなどのウォーターマークも判定、Verify AI APIは画像で一般提供"
date: 2026-12-11
company: google
category: policy
importance: medium
summary: "GoogleのAI生成コンテンツ判定ツール「SynthID Detector」が、アップロードされた画像・動画・音声についてC2PAのコンテンツ認証情報もあわせて確認できるようになった。Google Cloudは、C2PAとAI画像検出をまとめた「Verify AI API」を画像向けに一般提供した。"
sources:
  - name: "Google: New updates to SynthID Detector"
    url: "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/"
tags: ["SynthID", "C2PA", "電子透かし", "AI生成コンテンツ", "Google Cloud"]
---

## 概要
Googleは、AIが生成したコンテンツを見分けるツール「SynthID Detector」のアップデートを発表しました。
アップロードされた画像・動画・音声について、目に見えない電子透かし「SynthID」に加えて、コンテンツの出所を示す業界標準「C2PA コンテンツ認証情報（Content Credentials）」も確認できるようになりました。

## 主なポイント
- **C2PA への対応**: SynthID の電子透かしと C2PA のコンテンツ認証情報を1か所で確認でき、コンテンツについてより多くの手がかりが得られる。
- **パートナーの電子透かし**: Google のほか、OpenAI、NVIDIA、Kakao、Apple、そして新たに加わった HeyGen の SynthID 透かしを判定できる。
- **Verify AI API**: Google Cloud が、C2PA コンテンツ認証情報と、より幅広い AI 生成画像の検出を1つの API で提供する「Verify AI API」を、画像向けに一般提供（GA）した。

## 提供状況
- SynthID Detector：画像・動画・音声で C2PA の確認に対応
- Verify AI API：画像向けに一般提供（動画・音声への対応時期は発表では明らかにされていない）
