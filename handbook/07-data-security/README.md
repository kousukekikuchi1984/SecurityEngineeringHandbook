# 07 データとデータベース

目標は「保存から削除まで企業別の分離を保つ」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[06 アプリケーションとAPI](../../handbook/06-api-security/README.md)

上から順に読みます。Planned は未執筆です。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| DATA-001 | 分類と保持期間 | 個人情報、利用目的とデータの寿命 | API-012 | 収集、複製、削除の台帳を作る | M7 | Planned |
| DATA-002 | 行へのアクセス | PostgreSQLの権限と行レベルセキュリティ | DATA-001 | 企業別の読み書きを検証する | M7 | Planned |
| DATA-003 | 更新の整合性 | トランザクション、分離レベル、制約 | DATA-002 | 並行更新の期待結果を書く | M7 | Planned |
| DATA-004 | 複製先の保護 | 転送時と保存時の暗号化、マスキング | DATA-003 | 閲覧可能な主体を洗い出す | M7 | Planned |
| DATA-005 | 削除と復元 | バックアップ、復元と保持方針 | DATA-004 | 削除済みデータの扱いを復元試験に含める | M7 | Planned |

[全体目次](../../CURRICULUM.md) · 章を移動　[06 アプリケーションとAPI](../../handbook/06-api-security/README.md) · [08 クラウド基盤](../../handbook/08-cloud-security/README.md)
