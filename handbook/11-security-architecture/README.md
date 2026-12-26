# 11 設計と脅威モデリング

目標は「設計判断の根拠をレビューに残す」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[10 ソフトウェアの供給網](../../handbook/10-supply-chain/README.md)、[07 データとデータベース](../../handbook/07-data-security/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-11.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| ARCH-001 | [モデルの範囲](ARCH-001.md) | データフロー図、境界、信頼基盤（TCB） | SC-007, DATA-005 | 保証が依存する部品を絞る | M10 | Technical Review |
| ARCH-002 | [脅威の洗い出し](ARCH-002.md) | STRIDE、悪用事例と攻撃木の読み方 | ARCH-001 | 前提を添えて脅威を整理する | M10 | Technical Review |
| ARCH-003 | [要件への変換](ARCH-003.md) | リスク評価、要件、不変条件 | ARCH-002 | 優先順位と受け入れ条件を決める | M10 | Technical Review |
| ARCH-004 | [権限検査の設計](ARCH-004.md) | 完全仲介、参照モニター、最小権限、職務分離 | ARCH-003 | 検査を通らない例外を点検する | M10 | Technical Review |
| ARCH-005 | [多層防御の設計](ARCH-005.md) | ゼロトラストアーキテクチャと設計パターン | ARCH-004 | 共通の前提に依存する対策を見分ける | M10 | Technical Review |
| ARCH-006 | [分散処理の保証](ARCH-006.md) | 遅延、部分故障と失効 | ARCH-005 | 古い判断が残る時間を評価する | M10 | Technical Review |
| ARCH-007 | [形式仕様による検証](ARCH-007.md) | 状態遷移、不変条件と反例 | ARCH-006 | モデルの保証と実装の差を説明する | M10 | Technical Review |
| ARCH-008 | [設計レビュー](ARCH-008.md) | 証拠、残存リスクと担当者 | ARCH-007 | 再検証できる指摘を書く | M10 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[10 ソフトウェアの供給網](../../handbook/10-supply-chain/README.md) · [12 検知と復旧](../../handbook/12-incident-response/README.md)
