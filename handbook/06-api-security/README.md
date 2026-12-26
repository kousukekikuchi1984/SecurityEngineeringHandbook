# 06 アプリケーションとAPI

目標は「業務操作ごとに拒否条件とテストを作る」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[05 ブラウザとWeb](../../handbook/05-web-security/README.md)、[01 コンピュータとOS](../../handbook/01-operating-systems/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-6.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| API-001 | [入力契約](API-001.md) | 入力検証、型、未知の属性と一括代入 | WEB-007, OS-007 | 更新可能な項目を限定する | M7 | Technical Review |
| API-002 | [SQLの命令と値](API-002.md) | SQLインジェクションとパラメーター化 | API-001 | 値が命令に混ざらないテストを書く | M7 | Technical Review |
| API-003 | [解釈器への受け渡し](API-003.md) | OSコマンドとテンプレートへの注入、出力処理 | API-002 | 解釈箇所を減らす実装を選ぶ | M7 | Technical Review |
| API-004 | [パスの解決](API-004.md) | パストラバーサルとファイル参照 | API-003 | 許可範囲外の参照を拒む条件を書く | M7 | Technical Review |
| API-005 | [サーバーからの接続](API-005.md) | SSRF、外部実体参照（XXE）と通信制御 | API-004 | 接続先の制約と監視点を決める | M7 | Technical Review |
| API-006 | [復元処理と実行権限](API-006.md) | 安全でないデシリアライズとRCEという結果 | API-005 | 原因と実行主体の能力を分ける | M7 | Technical Review |
| API-007 | [認可漏れ](API-007.md) | IDOR、BOLA、BFLAとアクセス制御の不備 | API-006 | 対象と機能の拒否テストを書く | M7 | Technical Review |
| API-008 | [資源の予算](API-008.md) | レート制限と資源枯渇 | API-007 | 費用の高い操作に上限を設ける | M7 | Technical Review |
| API-009 | [二重処理の防止](API-009.md) | 業務ロジック、競合、TOCTOU、冪等性 | API-008 | 再送時の不変条件を定める | M7 | Technical Review |
| API-010 | [呼び出し単位](API-010.md) | REST、GraphQL、gRPC | API-009 | 検査を適用する単位を比べる | M7 | Technical Review |
| API-011 | [継続接続と通知](API-011.md) | WebSocketとWebhook | API-010 | 再認証と再送処理の要件を分ける | M7 | Technical Review |
| API-012 | [失敗時の情報](API-012.md) | 例外、エラー応答と機密情報 | API-011 | 利用者向け情報と内部記録を分ける | M7 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[05 ブラウザとWeb](../../handbook/05-web-security/README.md) · [07 データとデータベース](../../handbook/07-data-security/README.md)
