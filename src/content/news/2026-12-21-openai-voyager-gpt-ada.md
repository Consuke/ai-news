---
title: "OpenAI、限定パートナー向け新モデル「GPT-Ada」と提供プログラム「Voyager」を発表 — チップ設計やGPU最適化で大きな成果"
date: 2026-12-21
company: openai
category: model-release
importance: high
summary: "OpenAIが、企業や研究機関に最先端のAI能力をいち早く提供するプログラム「OpenAI Voyager」を始めた。最初に提供するモデル「GPT-Ada」は、64ビットRISC-V CPUコアの設計やGPUカーネルの最適化、物理学の難問などで成果を出したとしている。一般向けではなく、選ばれたパートナーに用途を絞って提供する。"
sources:
  - name: "OpenAI: Introducing OpenAI Voyager"
    url: "https://openai.com/index/voyager"
  - name: "OpenAI: GPT-Ada helps physicists make progress on decades-old problems"
    url: "https://openai.com/index/gpt-ada-physics"
  - name: "OpenAI: The next generation of game development"
    url: "https://openai.com/index/next-generation-game-development"
tags: ["GPT-Ada", "Voyager", "チップ設計", "Codex", "安全性"]
---

## 概要
OpenAIは、企業や研究機関に開発中の最先端のAI能力を提供し、一緒に新しい能力を開発する新しいプログラム「OpenAI Voyager」を発表しました。
最初に提供するモデルは「GPT-Ada」です。数学者エイダ・ラブレスにちなんで名付けられ、OpenAI 社内ではすでに大きな変化をもたらしているといいます。
高度に最適化されたソフトウェアを、新世代のハードウェアで得られる以上に改善できたり、一人で非常に大きなソフトウェアを作れたりしたとしています。

## 主なポイント
- **チップ設計**: 仕様書だけを渡して、高性能な64ビット RISC-V CPU コアを一から設計させた。最大の推論設定では90%の設計がすべての条件を満たし、参照用のコアをすべての評価ワークロードで上回った。合格した設計の推定処理性能は参照コアの5.0倍で、GPT-6.3 Astra（2.1倍）を大きく上回った。SemiAnalysis のチップ設計ベンチマークでは37.1と、Claude Fable 5.2（15.6）の2倍以上だった。
- **GPU カーネルの最適化**: Moonshot AI の Kimi K3.1-Pro の推論コードを、NVIDIA と AMD の GPU で高速化させた。SemiAnalysis が検証したベンチマークでは、同じ処理量で1億ドルのハードウェア費用を最大2,800万ドルまで減らせる可能性があるとしている。
- **ソフトウェア開発**: 約70の GPT-Ada エージェントが2日間で延べ3,000時間以上協力し、安全な Rust だけで書いた JavaScript エンジンを作った。エンジニアが書いた指示は計2,130語で、選んだテストの98%以上に合格した。
- **物理学**: 2本のプレプリントで、物理学者が GPT-Ada を使い、M理論で加速膨張する宇宙のこれまでで最も単純なモデルを作ったことや、標準模型の時間発展をシミュレーションする方法を示したことが報告された。
- **ゲーム制作**: 映画の映像と設定画からキャラクターと世界を再現したゲームと、Unreal Engine で一から作ったゲームを、小さなチームが約2週間で作った。
- **安全性**: GPT-6.3 Astra と同じく、サイバーセキュリティで Critical、生物・化学と AI の自己改善で High の水準に当たる。チップ設計やカーネル最適化は将来の AI 開発を加速しうるため、用途を限ってパートナーに提供するとしている。

## 提供状況
- **Voyager**: まず少数の企業と研究機関から始める。パートナーがモデルを直接使う場合と、OpenAI の研究者が開発中のモデルで代わりに実験する場合がある。参加を希望する組織は OpenAI に申し込める。
- **GPT-Ada**: 参加者は Codex、OpenAI API、パートナーのプラットフォームで使える。
- **今後**: 多くの能力を、いずれ一般向けのモデルにも取り入れる予定。
