---
title: "Amazon、オープンウェイトモデル「Amazon Ergo」を発表 — 1.1兆パラメータのMoE、Bedrockで毎秒400トークン超"
date: 2026-12-02
company: amazon
category: open-weights
importance: high
summary: "AWS re:Invent 2026でAmazonがエージェント・ソフトウェア開発向けの推論モデル「Amazon Ergo」を発表。重みを無償ライセンスで公開し、Amazon Bedrockでは入力100万トークンあたり1ドル、出力3ドルで提供する。"
sources:
  - name: "About Amazon: Introducing Amazon Ergo"
    url: "https://www.aboutamazon.com/amazon-ergo"
  - name: "Hugging Face: Amazon-FMR/Ergo"
    url: "https://huggingface.co/Amazon-FMR/Ergo"
tags: ["Amazon Ergo", "オープンウェイト", "Amazon Bedrock", "re:Invent 2026"]
---

## 概要
Amazonは AWS re:Invent 2026 で、エンタープライズのエージェント用途とソフトウェア開発に特化した推論モデル「Amazon Ergo」を発表しました。
重みは「Amazon Ergo Open-Weights License」のもとで Hugging Face に公開されており、Amazon Bedrock と Kiro からも利用できます。
Amazonは、公開した7つのコーディング系ベンチマークすべてで米国製オープンウェイトモデルの中で1位だとしています。

## 主なポイント
- **アーキテクチャ**: Mixture-of-Experts。総パラメータ数は1.1兆で、1トークンあたりに使うのは550億パラメータ。コンテキスト長は100万トークン。
- **速度**: Amazon Bedrock（AWS Trainium3 上で提供）で毎秒400出力トークン超。Amazonは同等クラスのモデルの2倍以上だとしている。
- **価格（Bedrock）**: 入力100万トークンあたり1ドル、出力100万トークンあたり3ドル。
- **性能**: Amazonの非公開社内タスク（評価用に学習から除外したもの）では、比較したすべてのオープンウェイトモデルと、前世代のクローズドモデル（GPT-5.5、Opus 4.8）を上回ったとしている。Terminal-Bench 4.0 のスコアは46.2%。
- **ライセンス**: 無償。実行・ファインチューニング・改変・再配布・商用製品への組み込みが可能（利用規定の遵守が条件）。
- **プライバシー**: Bedrock ではデータを保持しない（ゼロデータリテンション）。プロンプトや出力は学習に使われない。

## 提供状況
- 重み: Hugging Face（Amazon-FMR/Ergo）
- API: Amazon Bedrock
- 開発ツール: Kiro（発表当日から）
