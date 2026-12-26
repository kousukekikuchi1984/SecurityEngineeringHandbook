# 08 クラウド基盤

目標は「管理者と実行主体の責任を分ける」です。[構成C](../../architectures/C.md)を手元に置いてください。

先に読む章　[04 主体とアクセス管理](../../handbook/04-identity/README.md)、[02 通信経路とネットワーク](../../handbook/02-networking/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-8.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| CLOUD-001 | [管理権限の境界](CLOUD-001.md) | 責任共有モデル、IAMと開発・本番の分離 | IAM-009, NET-009 | 責任者と変更権限を対応付ける | M8 | Technical Review |
| CLOUD-002 | [到達性の制御](CLOUD-002.md) | VPC、Security Group、ネットワークACL | CLOUD-001 | 許可する送受信を表にする | M8 | Technical Review |
| CLOUD-003 | [公開経路](CLOUD-003.md) | オブジェクトストレージ、CDN、WAF | CLOUD-002 | 公開範囲と配信元の検査を区別する | M8 | Technical Review |
| CLOUD-004 | [実行時の秘密](CLOUD-004.md) | サーバーレス、インスタンスメタデータ、秘密管理 | CLOUD-003 | 処理別に秘密の取得権限を絞る | M8 | Technical Review |
| CLOUD-005 | [構成の差分](CLOUD-005.md) | Infrastructure as Code、設定のずれ、監査ログ | CLOUD-004 | 想定外の変更を追跡する | M8 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[07 データとデータベース](../../handbook/07-data-security/README.md) · [09 コンテナと仮想化](../../handbook/09-container-security/README.md)
