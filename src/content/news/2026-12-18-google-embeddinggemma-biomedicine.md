---
title: "Google、医療向けのオープン埋め込みモデル「EmbeddingGemma for Biomedicine」を公開 — 医用画像・臨床テキスト・単一細胞データを1つの空間に"
date: 2026-12-18
company: google
category: open-weights
importance: medium
summary: "Googleが、医療AIの開発者向けに、軽量なマルチモーダル埋め込みモデル「EmbeddingGemma for Biomedicine」を公開した。医用画像、臨床テキスト、単一細胞の遺伝子発現データを共通の埋め込み空間に変換する。病院内やオフラインの端末で動かせるため、患者データを外に出さずに検索や分類ができる。"
sources:
  - name: "Google: Introducing EmbeddingGemma for Biomedicine"
    url: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
tags: ["EmbeddingGemma", "Gemma", "医療AI", "埋め込みモデル", "MedGemma"]
---

## 概要
Googleは、医療AIの開発者や研究者向けに、オープンな埋め込みモデル「EmbeddingGemma for Biomedicine」を公開しました。
EmbeddingGemma 2 の小型でマルチモーダルな仕組みを医療分野向けにしたモデルで、Gemma 4 のアーキテクチャを基にしています。
医用画像、臨床テキスト、単一細胞の遺伝子発現データを共通の埋め込み空間に変換し、検索、分類、クラスタリング、エージェント型アプリなどに使えます。

## 主なポイント
- **必要な部分だけ読み込める**: テキストだけなら2.7億パラメータ、テキストと画像なら4.4億パラメータで、いずれも768次元の同じ空間に変換する。
- **長いコンテキスト**: 8,192トークンまで扱えるため、放射線科の読影レポート全文や、4方向のマンモグラフィーを1回で埋め込める。
- **病院内やスマホで動く**: 必要なメモリはテキストのみで約550MB、テキストと画像で約880MB。LiteRT-LM 向けの端末用の圧縮版は200MB未満からある。患者データを外部のサーバーに送らずに使える。
- **性能**: モデルカードの主要な医療ベンチマーク33個のうち32個で比較対象を上回った。画像と臨床テキストの27タスク中26タスクでは、約2倍の大きさの MedSigLIP に勝った。単一細胞データの6つのベンチマークでは、すべてで専門モデルを上回った。
- **MedGemma 2 との組み合わせ**: 検索拡張生成（RAG）の検索部分として使うと、10の臨床・マルチモーダル RAG ベンチマークすべてで MedGemma 2 の性能が上がった。電子カルテの質問応答では、関連記録の上位5件を検索するだけで正答率95.0%となり、関連記録をすべて渡した場合の97.4%に迫った。

## 提供状況
- **入手先**: Hugging Face、Gemini プラットフォーム、Kaggle で、HAI-DEF の利用規約のもとで公開。端末向けの版は Hugging Face の LiteRT Community から入手できる。
- **対応ツール**: Hugging Face Transformers、Sentence Transformers、vLLM、llama.cpp、Ollama などでそのまま使える。
- **注意点**: 公開されているデモは説明用で、完成品や承認された製品ではない。
