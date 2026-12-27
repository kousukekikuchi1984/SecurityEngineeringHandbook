# 12 検知と復旧

目標は「検知から復旧判定までの判断を記録する」です。[構成C](../../architectures/C.md)を手元に置いてください。

先に読む章　[11 設計と脅威モデリング](../../handbook/11-security-architecture/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-12.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| IR-001 | [監査証跡](IR-001.md) | ログ、時刻、相関IDと保全 | ARCH-008 | 機密値を残さず操作を追跡する | M11 | Technical Review |
| IR-002 | [監視と通知](IR-002.md) | SIEM、IDS、IPS、EDRの観測点、ARTEXと自動保留の判断、ディセプション技術 | IR-001 | 通知の根拠と誤検知を説明する | M11 | Technical Review |
| IR-003 | [初動判断](IR-003.md) | 分類、証拠保全とデジタルフォレンジックの基礎 | IR-002 | 記録すべき事実を時系列に並べる | M11 | Technical Review |
| IR-004 | [封じ込めと根絶](IR-004.md) | 影響調査、隔離、原因の除去 | IR-003 | 業務への影響から対応順を決める | M11 | Technical Review |
| IR-005 | [復旧の目標](IR-005.md) | 災害復旧、RTO、RPO、事業継続とサイバーレジリエンス | IR-004 | 復元点と再開条件を選ぶ | M11 | Technical Review |
| IR-006 | [事後検証](IR-006.md) | ポストモーテムと再発防止 | IR-005 | 対策に担当者と試験を割り当てる | M11 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[11 設計と脅威モデリング](../../handbook/11-security-architecture/README.md) · [13 AIエージェント](../../handbook/13-ai-security/README.md)
