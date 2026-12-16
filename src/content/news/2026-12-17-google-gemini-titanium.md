---
title: "Google、サイバー防御向けの最先端モデル「Gemini Titanium」を発表 — 審査を通った組織に限定提供、Chromeで未知の脆弱性140件を発見"
date: 2026-12-17
company: google
category: model-release
importance: high
summary: "Googleが、サイバーセキュリティに特化した最先端モデル「Gemini Titanium」を発表した。脆弱性の発見、悪用の検証、修正などで業界最高水準の性能を持つとしている。攻撃にも使える能力が高いため、追加の審査を通った重要インフラ事業者や政府などに限り、新設の「Fairwind Beacon」枠で提供する。"
sources:
  - name: "Google: Advancing frontier cyber defense with Gemini Titanium"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
tags: ["Gemini Titanium", "セキュリティ", "脆弱性", "Fairwind", "CodeMender"]
---

## 概要
Googleは、サイバー防御向けの最先端モデル「Gemini Titanium」を発表しました。
AIを使ったサイバー攻撃が急増し、攻撃者がエージェントで攻撃を自動化し始めているため、汎用モデルが安全に提供できる範囲を超えた性能を防御側に届けることが狙いです。
提供先は、信頼できる防御者向けの「Fairwind Program」に新設した、より厳しく管理された「Fairwind Beacon」枠の承認済みパートナーに限られます。

## 主なポイント
- **Chrome での成果**: Chrome のセキュリティチームが自動修正エージェント「CodeMender」と組み合わせて Chromium のコードを調べたところ、同クラスの他のモデルより5倍多くの脆弱性を確認し、未知の脆弱性を140件見つけた。生成した修正パッチは、97%以上のケースで他の主要モデルより高品質だった。
- **外部での検証**: Wiz の AI ペネトレーションテストでは、370時間以上エージェントを動かしても重大な問題が見つからなかった対象で、認証なしでクラウドに入れる経路をわずか15分で突き止めた。Mandiant による演習では、37個の脆弱性を仕込んだ9台構成のネットワークで、既知の権限昇格経路をすべて2時間以内に見つけた。
- **研究者による早期テスト**: 5つの研究者・研究グループに48時間だけ提供したところ、インターネット上の重要システムで100件を超えるゼロデイ脆弱性が見つかった。すべて責任ある開示の手続きを進めている。
- **7つの能力**: 脆弱性の発見、悪用の検証、ペネトレーションテスト、修正、マルウェアのリバースエンジニアリング、セキュリティ運用、AI システムへのレッドチーミング。このうちリバースエンジニアリング、企業のセキュリティ運用、AI へのレッドチーミングは、Gemini モデルとして初めて学習させた能力だという。
- **ベンチマーク**: SEC-bench Pro で 92.2%、Chrome の JavaScript エンジンの悪用を試す ExploitBench PLUS で 63.5%、リバースエンジニアリングの SRE-Bench で 99.2%。ペネトレーションテストでは Gemini 4 Neon を14.6ポイント上回った。
- **安全対策**: 化学・生物・放射性物質・核（CBRN）に関わる危害への防御と、モデルの蒸留を防ぐ仕組みは常に有効。サイバー悪用の制限は、認可されたセキュリティテストに限って調整できる。プロンプトインジェクションへの耐性も高く、Gray Swan の新しい評価での攻撃成功率は 0.3%（Gemini 4 Neon は 2.3%）。

## 提供状況
- **Fairwind Beacon**: 承認された重要インフラ事業者、同盟国の政府、認可を受けたレッドチームやセキュリティ研究事業者が対象。CrowdStrike、Palo Alto Networks、Zscaler などのパートナーがすでにテストしている。
- **従来の Fairwind 枠**: 審査を通った企業やセキュリティ企業に、防御用途向けの安全対策を施した Gemini モデルを引き続き提供する。
- **Google 社内**: 一部のチームで導入を始めており、Google Security Operations への組み込みも進めている。
