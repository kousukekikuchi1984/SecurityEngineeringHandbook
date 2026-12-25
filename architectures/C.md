# 構成C クラウドで動く請求書API

構成Bの業務処理を本番環境に配備する。接続秘密、業務データ、構成変更の記録を守る。

以下は架空の設計上の仮定です。

| 部品 | 責務と許可範囲 |
| --- | --- |
| Public Subnet | 外部向けの受付を置く |
| Private Subnet | 内部の入口に限って転送する |
| Kubernetes | 配備担当者の操作を認可し、実行単位を管理する |
| Container | 割り当てられた身元でAPIを実行する |
| IAM | 実行主体と管理者の権限を判定する |
| Secret Manager | 本番APIに専用の接続秘密だけを渡す |
| Managed Database | 接続を認証し、業務用の権限を適用する |
| Monitoring | 異常な取得数やエラーを通知する |
| Audit Log | 管理操作と秘密へのアクセスを記録する |

## 通常の処理

矢印は要求やデータが届く向きです。応答は必要な箇所だけ示します。

```mermaid
flowchart TD
  subgraph VPC
    N1["Public Subnet"]
    N2["Private Subnet"]
    N4["Container"]
  end
  N1["Public Subnet"] -->|許可したHTTPS要求| N2["Private Subnet"]
  N2["Private Subnet"] -->|API要求| N4["Container"]
  N3["Kubernetes"] -->|配備設定| N4["Container"]
  N4["Container"] -->|短期資格を要求| N5["IAM"]
  N4["Container"] -->|資格を提示して取得| N6["Secret Manager"]
  N4["Container"] -->|暗号化した更新要求| N7["Managed Database"]
  N4["Container"] -->|集計した指標| N8["Monitoring"]
  N5["IAM"] -->|権限変更の記録| N9["Audit Log"]
  N6["Secret Manager"] -->|取得記録| N9["Audit Log"]
```

仮想ネットワーク（VPC）内の公開区画と非公開区画を分ける。Containerは非公開区画に置く。図の区画名は各区画の受付を表す。管理面と実行面も別の境界とし、開発用の資格では本番を変更できない設計にする。

## 侵害された場合

実行中の処理が侵害されると業務用接続で許可した行に影響する。配備権限も兼ねると別の処理へ広がる。

## 防御と復旧

管理権限を分離して監査先を別管理にする。取得急増時は実行資格を止め、接続秘密の更新後に疎通を確認する。

[構成一覧](README.md) · [全体目次](../CURRICULUM.md)
