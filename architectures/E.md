# 構成E 変更案を作るAIエージェント

利用者が架空のリポジトリの文書修正を頼む。非公開文書、記憶、操作権限、承認記録を守る。

以下は架空の設計上の仮定です。

| 部品 | 責務と許可範囲 |
| --- | --- |
| User | 修正先を指定し、差分を承認する |
| Agent Runtime | 利用者を認証し、提案と実行を分ける |
| LLM Provider | 許可された抜粋から案を生成する |
| Context / Memory | 利用者別に出所と保存期限を管理する |
| Policy Engine | 操作、対象、引数、期限を検査する |
| Approval System | 承認者と確定した差分を結び付ける |
| MCP Client | 許可された依頼を中継する |
| MCP Server | 呼び出し元を認証し、実行前に再認可する |
| Sandbox | 作業領域と通信を制限する |
| Filesystem | 一時コピーだけを書き換える |
| Shell | 許可した検査だけを実行する |
| GitHub | 指定先の変更案だけを受け取る |
| External API | 公開資料を読み取り専用で返す |
| Audit Log | 提案、判断、結果を同じ識別子で記録する |

## 提案と承認

矢印は要求やデータが届く向きです。応答は必要な箇所だけ示します。

```mermaid
flowchart TD
  N1["User"] -->|修正依頼| N2["Agent Runtime"]
  N4["Context / Memory"] -->|出所付きの抜粋| N2["Agent Runtime"]
  N2["Agent Runtime"] -->|送信を許した文| N3["LLM Provider"]
  N3["LLM Provider"] -->|変更案| N2["Agent Runtime"]
  N2["Agent Runtime"] -->|差分の提示依頼| N6["Approval System"]
  N1["User"] -->|差分の承認| N6["Approval System"]
  N2["Agent Runtime"] -->|操作案と承認参照| N7["MCP Client"]
```

承認する内容は、モデルの出力から利用者が確認した差分に絞ります。

## 実行前の検査と出力先

矢印は要求やデータが届く向きです。応答は必要な箇所だけ示します。

```mermaid
flowchart TD
  N7["MCP Client"] -->|認証済みの依頼| N8["MCP Server"]
  N8["MCP Server"] -->|操作の照会| N5["Policy Engine"]
  N6["Approval System"] -->|承認した内容| N5["Policy Engine"]
  N8["MCP Server"] -->|制限付きの検査| N9["Sandbox"]
  N9["Sandbox"] -->|一時ファイル| N10["Filesystem"]
  N9["Sandbox"] -->|検査指示| N11["Shell"]
  N8["MCP Server"] -->|承認済みの差分| N12["GitHub"]
  N8["MCP Server"] -->|公開資料の照会| N13["External API"]
  N8["MCP Server"] -->|実行結果と判断| N14["Audit Log"]
```

外部文書、モデル提供元、ツール実行、隔離領域の出口が境界になる。外部通信は暗号化し、モデルには実行資格を渡さない。方針を確認できなければ拒否する。

## 侵害された場合

外部文書により提案が変わる可能性がある。承認後の引数変更を見逃すと、サーバーに許した変更先まで影響する。本番配備の権限はない。

## 防御と復旧

対象、差分、期限が変われば再承認を求める。監査記録と差分が違えば委譲を解除し、変更案と保存済みの記憶を確認する。

[構成一覧](README.md) · [全体目次](../CURRICULUM.md)
