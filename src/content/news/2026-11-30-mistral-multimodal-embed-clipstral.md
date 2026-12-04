---
title: "Mistral、画像・動画・多言語テキストを同じ空間に埋め込むオープンモデル「Mistral Multimodal Embed（Clipstral）」を公開"
date: 2026-11-30
company: mistral
category: open-weights
importance: medium
summary: "Mistralが、画像・動画・多言語テキストを1つの埋め込み空間にまとめる12億パラメータのオープンウェイトモデル「Mistral Multimodal Embed（通称Clipstral）」をApache 2.0で公開した。4B以下のオープンモデルの中で、画像・動画の検索性能が最も高いとしている。"
sources:
  - name: "Mistral: Introducing Mistral Multimodal Embed"
    url: "https://mistral.ai/news/mistral-multimodal-embed"
tags: ["Clipstral", "埋め込みモデル", "マルチモーダル", "オープンウェイト"]
---

## 概要
Mistralは、画像・動画・多言語テキストを共通の埋め込み空間に変換するオープンウェイトモデル「Mistral Multimodal Embed」（通称 Clipstral）を公開しました。
画像や文章で大量のメディアを検索したり、分類や重複除去をしたりする用途を想定しています。

## 主なポイント
- **規模**: 12.4億パラメータ。内訳は画像用 Vision Transformer 4.09億、動画用の時空間エンコーダー0.5億、テキストエンコーダー7.83億。
- **入力**: 画像と動画を元の解像度・縦横比のまま処理できる。テキストに固定の長さ上限はなく、多言語に対応する。
- **性能**: 14のオープンウェイトのエンコーダーと37のベンチマークで比較した。4B以下のモデルの中で、画像・動画の検索性能は最も高いとしている。36言語の画像・テキスト検索ベンチマーク XM3600 では R@1 59.7 で、4B以下のモデルの中で首位。
- **ライセンス**: 重みと推論コードは Hugging Face で Apache 2.0 で公開。技術レポートも同時に公開された。

## 提供状況
- 重み・推論コード: Hugging Face（Apache 2.0）
