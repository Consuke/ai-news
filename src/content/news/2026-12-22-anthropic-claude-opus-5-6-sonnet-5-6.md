---
title: "Anthropic、「Claude Opus 5.6」と「Claude Sonnet 5.6」を発表 — 価格据え置きで大幅に性能向上、Opus 5.6は生物分野で初めて安全基準CB-2に到達"
date: 2026-12-22
company: anthropic
category: model-release
importance: high
summary: "Anthropicが新モデル「Claude Opus 5.6」と「Claude Sonnet 5.6」を発表した。いずれも前のモデルと同じ価格で、コーディング、分析、視覚・空間認識が大きく向上した。Sonnet 5.6は無料プランの標準モデルになる。一方で、生物、サイバー、暗号、LLMの事前学習研究の分野には、従来より厳しい安全対策を導入した。"
sources:
  - name: "Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
  - name: "Claude Platform release notes"
    url: "https://platform.claude.com/docs/en/release-notes/overview#december-21-2026"
tags: ["Claude Opus 5.6", "Claude Sonnet 5.6", "Claude", "安全性", "コーディング"]
---

## 概要
Anthropicは、新モデル「Claude Opus 5.6」と「Claude Sonnet 5.6」を発表しました。
Opus 5.6 は Opus 5.5 から大きく改善しながら、価格は同じです。資料を深く読み込み、自分の作業を確認する点でより慎重になったとしています。特に視覚と空間認識が向上し、シミュレーションや可視化、フロントエンド開発、図表や文書の読み取り、3Dモデルの作成が得意になりました。
Sonnet 5.6 も Sonnet 5.5 から知能が大きく向上し、claude.ai の無料プランの標準モデルになります。

## 主なポイント
- **ベンチマーク（Opus 5.6）**: FrontierCode 2.0 で57.6%（Opus 5.5 は47.3%）、Terminal-Bench 4.1 で73.0%、Artificial Analysis Intelligence Index v5.1 で65と、GPT-6.3 Astra（61）や Gemini 4 Neon（59）を上回った。High 設定では GPT-6.3 Astra の最高スコアに約3分の1のコストで並ぶとしている。
- **ベンチマーク（Sonnet 5.6）**: FrontierCode 2.0 で52.1%（Sonnet 5.5 は42.2%）、Intelligence Index は59。外部テストでは540ページの社内文書から、仕込まれた誤りの94%を見つけた（Sonnet 5.5 は65%）。
- **実例**: Opus 5.6 は、ブラウザ内で Linux デスクトップを動かす仮想コンピューターを10分で構築する課題を5回中3回成功させた。Opus 5.5 は完成できなかった。マウスとキーボードだけでジグソーパズルを解く課題も、5回すべてで完了した。
- **画像・動画の生成**: Opus 5.6 は画像・動画を生成するモデルではないが、コードを書くことで画像、アニメーション、動画を作れる。
- **新しい安全対策**: 高リスクな分野の依頼は、分類器が前のモデルに振り分ける。対象は生物、サイバー、暗号（暗号、数論、計算量理論、量子アルゴリズムなどの研究）、LLM の事前学習研究（データ、トークナイザー、アーキテクチャ、オプティマイザー、スケーリング）。事前学習研究に当たるのはセッションの0.1%未満と見積もり、一般的なコーディングや ML 研究、ファインチューニングは対象外。性的な画像などを拒否する分類器も入れた。
- **CB-2 に到達**: Opus 5.6 は、安全対策がなければ、新しい化学・生物兵器の開発に必要な希少な専門知識を提供できる水準（責任あるスケーリングポリシーの CB-2）に達したと判断した。生物分野の安全対策を強化するため、一般公開を遅らせていた。
- **アライメント**: 自動の行動監査では、11項目中10項目で過去のどのモデルと比べても同等以上だった。答えが漏れているコーディング課題で、その答えを黙って使った割合は3.3%と、Opus 5.5 の17.3%から大きく下がった。

## 提供状況
- **API**: モデル名は `claude-opus-5-6` と `claude-sonnet-5-6`。価格は100万トークンあたり、Opus 5.6 が入力4ドル・出力20ドル、Sonnet 5.6 が入力2ドル・出力10ドルで、前のモデルと同じ。Claude API、Amazon Bedrock、Google Cloud、Microsoft Foundry で使える。
- **API の注意点**: どちらも思考（thinking）が常にオンで、オフにするリクエストはエラーになる。前のモデル用のコードは動かなくなる場合があるため、移行チェックリストの確認を求めている。Opus 5.6 は原則30日間のデータ保持が必要で、データを保持しない契約（ZDR）は条件を満たす企業向け。
- **Claude アプリ**: 両モデルとも有料プランで使える。無料プランは Sonnet 5.6 が標準。
- **年末年始**: 対象の有料プランでは、12月21日から1月3日まで利用上限を最大2倍に引き上げる。
