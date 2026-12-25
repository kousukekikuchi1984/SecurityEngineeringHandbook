# 構成B 複数企業で使う請求書管理サービス

企業の経理担当者が請求書を登録し、承認者が承認すると取引先への通知を予約する。金額、添付、承認履歴、送付先を守る。

以下は架空の設計上の仮定です。

| 部品 | 責務と許可範囲 |
| --- | --- |
| Browser | 担当者の入力と承認者の操作を送る |
| DNS | サービス名に対応する接続先を返す |
| CDN | 公開用の静的ファイルだけをキャッシュする |
| WAF | 入口で要求の形式と量を制限する |
| Load Balancer | 画面と業務処理に振り分ける |
| Frontend | 画面を組み立てる |
| Backend API | 本人、所属、対象企業、役割、承認状態を検査する |
| Identity Provider | 利用者を認証し、本人確認の結果を発行する |
| PostgreSQL | 原本と承認履歴を企業別に保存する |
| Redis | 期限付きのセッションを保持する |
| Object Storage | 企業別に添付を保管する |
| Message Queue | 通知待ちの識別子を保持する |
| Background Worker | 承認済みの送付先を再確認して通知する |
| External API | 通知依頼を受け取る |

## 利用者から業務処理まで

矢印は要求やデータが届く向きです。応答は必要な箇所だけ示します。

```mermaid
flowchart TD
  N1["Browser"] -->|名前の問い合わせ| N2["DNS"]
  N1["Browser"] -->|ログイン| N8["Identity Provider"]
  N1["Browser"] -->|HTTPSで画面と操作を要求| N3["CDN"]
  N3["CDN"] -->|動的要求| N4["WAF"]
  N4["WAF"] -->|許可した要求| N5["Load Balancer"]
  N5["Load Balancer"] -->|画面要求| N6["Frontend"]
  N5["Load Balancer"] -->|業務要求と認証結果| N7["Backend API"]
  N7["Backend API"] -->|発行元の鍵を照会| N8["Identity Provider"]
```

画面と業務操作は受付後に分かれ、操作の許可はBackend APIが決めます。

## 保存から通知まで

矢印は要求やデータが届く向きです。応答は必要な箇所だけ示します。

```mermaid
flowchart TD
  N7["Backend API"] -->|企業別に原本を更新| N9["PostgreSQL"]
  N7["Backend API"] -->|セッション照会| N10["Redis"]
  N7["Backend API"] -->|添付を保存| N11["Object Storage"]
  N7["Backend API"] -->|企業と通知ID| N12["Message Queue"]
  N12["Message Queue"] -->|通知IDを配送| N13["Background Worker"]
  N13["Background Worker"] -->|送信対象だけを照会| N9["PostgreSQL"]
  N13["Background Worker"] -->|最小限の通知| N14["External API"]
```

外部の認証元と通知先、入口、企業別の保存先、非同期処理が境界になる。内部も暗号化してサービスを識別する。APIは認証結果の発行者と宛先を確認し、担当者による自己承認を拒む。

## 侵害された場合

企業を取り違えたジョブは誤送信につながる。ワーカーの閲覧範囲が全社なら全社の通知情報が対象になる。原本の変更権限は与えない。

## 防御と復旧

企業と通知IDを組にして照合し、重複送信を抑える。送信記録と承認履歴が合わなければ配送を止め、未送信分を再照合する。

[構成一覧](README.md) · [全体目次](../CURRICULUM.md)
