# 10 ソフトウェアの供給網

目標は「本番に届く変更の出所を追う」です。[構成D](../../architectures/D.md)を手元に置いてください。

先に読む章　[09 コンテナと仮想化](../../handbook/09-container-security/README.md)

上から順に読みます。Planned は未執筆です。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| SC-001 | 変更の承認 | Git、GitHub、リポジトリ権限、ブランチ保護とコードレビュー | CTR-005 | 承認者と変更者を分離する | M9 | Planned |
| SC-002 | 依存先の決定 | 依存関係の混同、類似名とロックファイル | SC-001 | 取得元と固定対象を点検する | M9 | Planned |
| SC-003 | ビルドの信頼境界 | CI/CD、GitHub Actionsと外部アクション | SC-002 | 未審査の入力から秘密を隔離する | M9 | Planned |
| SC-004 | 配備の身元 | CI/CDのOIDCと配備条件 | SC-003 | 短期権限を渡す条件を定める | M9 | Planned |
| SC-005 | 構成の追跡 | SBOM、SCAと脆弱性管理 | SC-004 | 影響する版と更新先を絞る | M9 | Planned |
| SC-006 | 検査の選択 | 秘密の検出、SAST、DASTの対象と限界 | SC-005 | 検査で見えない範囲を挙げる | M9 | Planned |
| SC-007 | 成果物の検証 | 署名、来歴、再現可能ビルド、SLSA | SC-006 | 配備を止める条件を記述する | M9 | Planned |

[全体目次](../../CURRICULUM.md) · 章を移動　[09 コンテナと仮想化](../../handbook/09-container-security/README.md) · [11 設計と脅威モデリング](../../handbook/11-security-architecture/README.md)
