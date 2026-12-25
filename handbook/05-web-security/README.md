# 05 ブラウザとWeb

目標は「ブラウザとサーバーの検査を分担する」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[04 主体とアクセス管理](../../handbook/04-identity/README.md)

上から順に読みます。Planned は未執筆です。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| WEB-001 | オリジンの境界 | 同一オリジンポリシーとCORS | IAM-009 | 送信と応答の読み取りを分ける | M6 | Planned |
| WEB-002 | ブラウザの保存領域 | Cookie属性、LocalStorage、SessionStorage、キャッシュ | WEB-001 | 機密情報の残る場所を特定する | M6 | Planned |
| WEB-003 | 要求の意図 | CSRFと自動送信される資格情報 | WEB-002 | 更新要求の拒否条件を選ぶ | M6 | Planned |
| WEB-004 | 表示と実行の境界 | HTML注入、DOM、XSSと出力文脈 | WEB-003 | 安全な表示処理を選ぶ | M6 | Planned |
| WEB-005 | 読み込みと画面の制限 | CSP、クリックジャッキング、HTTPセキュリティヘッダー | WEB-004 | 埋め込みの許可範囲を決める | M6 | Planned |
| WEB-006 | 遷移先の検査 | オープンリダイレクトと戻り先 | WEB-005 | 許可する遷移をテストする | M6 | Planned |
| WEB-007 | ファイルの受け渡し | アップロード、配信元、ダウンロード | WEB-006 | 保存時と表示時の対策を対応付ける | M6 | Planned |

[全体目次](../../CURRICULUM.md) · 章を移動　[04 主体とアクセス管理](../../handbook/04-identity/README.md) · [06 アプリケーションとAPI](../../handbook/06-api-security/README.md)
