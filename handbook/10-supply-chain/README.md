# 10 ソフトウェアの供給網

目標は「本番に届く変更の出所を追う」です。[構成D](../../architectures/D.md)を手元に置いてください。

先に読む章　[09 コンテナと仮想化](../../handbook/09-container-security/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-10.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| SC-001 | [変更の承認](SC-001.md) | Git、GitHub、リポジトリ権限、ブランチ保護とコードレビュー | CTR-005 | 承認者と変更者を分離する | M9 | Technical Review |
| SC-002 | [依存先の決定](SC-002.md) | 依存関係の混同、類似名とロックファイル | SC-001 | 取得元と固定対象を点検する | M9 | Technical Review |
| SC-003 | [ビルドの信頼境界](SC-003.md) | CI/CD、GitHub Actionsと外部アクション | SC-002 | 未審査の入力から秘密を隔離する | M9 | Technical Review |
| SC-004 | [配備の身元](SC-004.md) | CI/CDのOIDCと配備条件 | SC-003 | 短期権限を渡す条件を定める | M9 | Technical Review |
| SC-005 | [構成の追跡](SC-005.md) | SBOM、SCAと脆弱性管理 | SC-004 | 影響する版と更新先を絞る | M9 | Technical Review |
| SC-006 | [検査の選択](SC-006.md) | 秘密の検出、SAST、DASTの対象と限界 | SC-005 | 検査で見えない範囲を挙げる | M9 | Technical Review |
| SC-007 | [成果物の検証](SC-007.md) | 署名、来歴、再現可能ビルド、SLSA | SC-006 | 配備を止める条件を記述する | M9 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[09 コンテナと仮想化](../../handbook/09-container-security/README.md) · [11 設計と脅威モデリング](../../handbook/11-security-architecture/README.md)
