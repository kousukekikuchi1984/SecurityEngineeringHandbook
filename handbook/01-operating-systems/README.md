# 01 コンピュータとOS

目標は「実行主体の権限と隔離の限界を読む」です。[構成A](../../architectures/A.md)を手元に置いてください。

先に読む章　[00 守る対象と設計原則](../../handbook/00-fundamentals/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-1.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| OS-001 | [命令とメモリ](OS-001.md) | CPU、アドレス、スタックとヒープ | FUND-008 | 値の寿命と格納場所を追う | M2 | Technical Review |
| OS-002 | [並行する実行単位](OS-002.md) | プロセス、スレッド、仮想メモリ | OS-001 | 共有される状態を図示する | M2 | Technical Review |
| OS-003 | [カーネルへの依頼](OS-003.md) | ユーザー空間とシステムコール | OS-002 | 操作を許可する位置を示す | M2 | Technical Review |
| OS-004 | [ファイルへの権限](OS-004.md) | 所有者、グループ、パーミッションとLinux Capabilities | OS-003 | 実行主体の読み書きを判定する | M2 | Technical Review |
| OS-005 | [メモリ安全性とRust](OS-005.md) | 所有権、借用、unsafeの境界 | OS-004 | 安全性の前提をレビューする | M2 | Technical Review |
| OS-006 | [競合状態](OS-006.md) | 並行更新と同期 | OS-005 | 結果が変わる実行順を指摘する | M2 | Technical Review |
| OS-007 | [隔離の単位](OS-007.md) | プロセス分離、サンドボックス、仮想化 | OS-006 | 共有する資源と残る影響を比べる | M2 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[00 守る対象と設計原則](../../handbook/00-fundamentals/README.md) · [02 通信経路とネットワーク](../../handbook/02-networking/README.md)
