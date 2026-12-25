# 構成D 変更から本番配備まで

開発者が変更を提案し、別の担当者が承認する。ソース、依存版、配備資格、成果物の同一性を守る。

以下は架空の設計上の仮定です。

| 部品 | 責務と許可範囲 |
| --- | --- |
| Developer | 変更と試験結果を提出する |
| GitHub | 本人を確認し、レビュー済みの変更だけを取り込む |
| GitHub Actions | 確定した版の検査と配備を別のジョブにする |
| Dependency Registry | 固定した版の依存物を提供する |
| Build Environment | 隔離した環境で検査し、候補だけを発行する |
| Artifact Registry | 内容の識別値と来歴を保存する |
| Deployment Environment | 承認対象と来歴を照合し、短期の配備権限を使う |
| Production | 配備専用の主体からだけ更新を受ける |

## 通常の処理

矢印は要求やデータが届く向きです。応答は必要な箇所だけ示します。

```mermaid
flowchart TD
  N1["Developer"] -->|変更案| N2["GitHub"]
  N2["GitHub"] -->|承認済みの版| N3["GitHub Actions"]
  N3["GitHub Actions"] -->|ビルド指示| N5["Build Environment"]
  N4["Dependency Registry"] -->|依存物| N5["Build Environment"]
  N5["Build Environment"] -->|候補と来歴| N6["Artifact Registry"]
  N3["GitHub Actions"] -->|承認記録と識別値| N7["Deployment Environment"]
  N6["Artifact Registry"] -->|候補| N7["Deployment Environment"]
  N7["Deployment Environment"] -->|検証済みの版| N8["Production"]
```

外部依存の取得、ビルドから配備への引き渡し、本番への接続が境界になる。通信相手を確認し、未審査の変更には発行権限を渡さない。

## 侵害された場合

ビルド侵害はその環境で作った候補に及ぶ。来歴の発行元まで侵害されると、不正な候補も本番に届き得る。

## 防御と復旧

配備時に独立した承認記録と照合する。不一致なら配備を止め、履歴をたどり信頼できる版に戻す。

[構成一覧](README.md) · [全体目次](../CURRICULUM.md)
