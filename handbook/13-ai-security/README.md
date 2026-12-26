# 13 AIエージェント

攻撃側がAIを使う場合は、[ARTEXの事例と防御の判断](../../handbook/12-incident-response/IR-002.md#artexを使う攻撃に監視を増やすだけで間に合うか)を参照してください。

目標は「提案から実行までの権限を制限する」です。[構成E](../../architectures/E.md)を手元に置いてください。

先に読む章　[12 検知と復旧](../../handbook/12-incident-response/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-13.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| AI-001 | [モデルを信頼する範囲](AI-001.md) | LLM、指示とデータ、直接・間接のプロンプト注入 | IR-006 | 外部文書と指示の出所を分ける | M12 | Technical Review |
| AI-002 | [検索と記憶](AI-002.md) | RAG、コンテキストの秘密と記憶の完全性 | AI-001 | 取得時と保存時の権限を定める | M12 | Technical Review |
| AI-003 | [ツールの呼び出し](AI-003.md) | MCP、クライアントとサーバーの境界 | AI-002 | 処理を強制する側を特定する | M12 | Technical Review |
| AI-004 | [代理実行](AI-004.md) | エージェント間の委譲、Capabilityとサンドボックス | AI-003 | 委譲先の権限上限を示す | M12 | Technical Review |
| AI-005 | [人による承認](AI-005.md) | 承認対象と実行内容の一致、方針の強制 | AI-004 | 変更時の再承認条件を定義する | M12 | Technical Review |
| AI-006 | [処理全体の監査](AI-006.md) | ワークフローの脅威モデルと監査可能性 | AI-005 | 提案、判断、結果を関連付ける | M12 | Technical Review |
| AI-007 | [生成物の受け入れ](AI-007.md) | AI生成コードとモデルの供給網 | AI-006 | 出所とレビューの記録を評価する | M12 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[12 検知と復旧](../../handbook/12-incident-response/README.md) · [14 人と組織](../../handbook/14-organizational-security/README.md)
