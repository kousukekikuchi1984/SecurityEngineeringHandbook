# 09 コンテナと仮想化

目標は「コンテナから影響が及ぶ範囲を評価する」です。[構成C](../../architectures/C.md)を手元に置いてください。

先に読む章　[08 クラウド基盤](../../handbook/08-cloud-security/README.md)、[01 コンピュータとOS](../../handbook/01-operating-systems/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-9.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| CTR-001 | [イメージから実行まで](CTR-001.md) | Docker、レジストリ、イメージと実行設定 | CLOUD-005, OS-007 | 配布物と実行時の状態を分ける | M8 | Technical Review |
| CTR-002 | [カーネルの共有](CTR-002.md) | Namespace、cgroupsと仮想マシンの違い | CTR-001 | 隔離の限界を説明する | M8 | Technical Review |
| CTR-003 | [実行権限の制限](CTR-003.md) | Rootless、seccomp、AppArmorとSELinux | CTR-002 | 処理に不要な権限を列挙する | M8 | Technical Review |
| CTR-004 | [Kubernetesの管理権限](CTR-004.md) | 制御面、サービスアカウントとRBAC | CTR-003 | 操作可能な資源を特定する | M8 | Technical Review |
| CTR-005 | [Podの隔離](CTR-005.md) | Pod SecurityとNetwork Policy | CTR-004 | 実行設定と通信経路をレビューする | M8 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[08 クラウド基盤](../../handbook/08-cloud-security/README.md) · [10 ソフトウェアの供給網](../../handbook/10-supply-chain/README.md)
