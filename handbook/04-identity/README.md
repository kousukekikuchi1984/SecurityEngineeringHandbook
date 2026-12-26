# 04 主体とアクセス管理

目標は「誰が何をどこまで委譲できるか定める」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[03 暗号技術の使い方](../../handbook/03-cryptography/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-4.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| IAM-001 | [主体の識別](IAM-001.md) | Identity、認証、認可、利用記録 | CRYPTO-008 | 各判断に必要な証拠を分ける | M5 | Technical Review |
| IAM-002 | [本人確認と回復](IAM-002.md) | パスワード、多要素認証、WebAuthnとパスキー | IAM-001 | 紛失時も含めて確認手段を評価する | M5 | Technical Review |
| IAM-003 | [ログイン状態](IAM-003.md) | Cookie、セッション、トークンとJWT | IAM-002 | 発行から失効までを描く | M5 | Technical Review |
| IAM-004 | [アクセス方針](IAM-004.md) | ACL、RBAC、ABAC、ReBAC | IAM-003 | 同じ規則を役割と関係で表す | M5 | Technical Review |
| IAM-005 | [委譲と代理](IAM-005.md) | Capability、失効、混乱した代理人と権限昇格 | IAM-004 | 代理処理の権限上限を決める | M5 | Technical Review |
| IAM-006 | [OAuth 2.0の委譲](IAM-006.md) | クライアント、対象資源とスコープ | IAM-005 | 許可の対象を図示する | M5 | Technical Review |
| IAM-007 | [連携ログイン](IAM-007.md) | OpenID Connect、SAMLとSSO | IAM-006 | 発行者と受信者の検査を指定する | M5 | Technical Review |
| IAM-008 | [機械の身元](IAM-008.md) | APIキー、サービスアカウント、ワークロードID | IAM-007 | 短期資格と固定秘密の管理を比べる | M5 | Technical Review |
| IAM-009 | [企業別の権限](IAM-009.md) | テナント所属と資源所有者 | IAM-008 | 越境を拒む権限表を作る | M5 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[03 暗号技術の使い方](../../handbook/03-cryptography/README.md) · [05 ブラウザとWeb](../../handbook/05-web-security/README.md)
