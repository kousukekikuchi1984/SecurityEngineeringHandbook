# 00 守る対象と設計原則

目標は「構成図から守るべき条件を言葉にする」です。[構成A](../../architectures/A.md)を手元に置いてください。

前提章はありません。上から順に読みます。Reviewed はレビュー済み、Technical Review は技術レビュー中、Planned は未執筆です。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| FUND-001 | [資産と保護の目的](FUND-001.md) | 請求書の機密性・完全性・可用性（CIA） | なし | 閲覧、改ざん、停止の影響を分ける | M1 | Reviewed |
| FUND-002 | [主体とデータフロー](FUND-002.md) | 依頼者、処理者、保存先 | FUND-001 | 図の矢印に主体とデータを書く | M1 | Reviewed |
| FUND-003 | [信頼境界と強制点](FUND-003.md) | 入力を信用する条件と保護を強制する境界 | FUND-002 | 検査を担う部品を指定する | M1 | Technical Review |
| FUND-004 | [脅威からリスクまで](FUND-004.md) | 脅威主体、脆弱性、悪用、攻撃と損失 | FUND-003 | 可能性と影響を根拠付きで評価する | M1 | Technical Review |
| FUND-005 | [攻撃面と侵害範囲](FUND-005.md) | 入口、経路、得られる能力と制約 | FUND-004 | 到達可能な資産と範囲外の資産を分ける | M1 | Technical Review |
| FUND-006 | [守り続ける条件](FUND-006.md) | 脅威モデルとセキュリティ不変条件 | FUND-005 | 業務要件を検査可能な条件に直す | M1 | Technical Review |
| FUND-007 | [必要な権限の絞り方](FUND-007.md) | 最小権限とゼロトラストの考え方 | FUND-006 | 主体ごとに不要な操作を除く | M1 | Technical Review |
| FUND-008 | [障害に強い設計](FUND-008.md) | 多層防御、安全な初期値と失敗時の動作 | FUND-007 | 設計段階で利便性と拒否時の損失を比較する | M1 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[01 コンピュータとOS](../../handbook/01-operating-systems/README.md)
