# 03 暗号技術の使い方

目標は「必要な保証からライブラリと鍵の扱いを選ぶ」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[02 通信経路とネットワーク](../../handbook/02-networking/README.md)

上から順に読みます。Planned は未執筆です。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| CRYPTO-001 | 暗号の目的 | 符号化、暗号化、ハッシュ関数 | NET-009 | 可逆性と必要な秘密を比べる | M4 | Planned |
| CRYPTO-002 | 乱数の用途 | エントロピーと一意性 | CRYPTO-001 | 用途に適した乱数源を選ぶ | M4 | Planned |
| CRYPTO-003 | 共通鍵で守る通信 | MACと認証付き暗号 | CRYPTO-002 | 既存ライブラリの入力条件を確認する | M4 | Planned |
| CRYPTO-004 | 公開鍵と署名 | 公開鍵暗号、デジタル署名と鍵交換 | CRYPTO-003 | 誰が何を検証できるか説明する | M4 | Planned |
| CRYPTO-005 | 証明書と信頼の起点 | PKI、証明書の連鎖と名前 | CRYPTO-004 | 接続先の確認条件を列挙する | M4 | Planned |
| CRYPTO-006 | TLSの保証 | 鍵交換、相手の認証、通信の保護 | CRYPTO-005 | 終端後に残るリスクを示す | M4 | Planned |
| CRYPTO-007 | パスワードの保存 | ソルト、鍵導出関数（KDF）、照合コスト | CRYPTO-006 | 保存方式と更新条件を選ぶ | M4 | Planned |
| CRYPTO-008 | 鍵のライフサイクル | KMS、HSM、ローテーションと廃棄 | CRYPTO-007 | 移行中の復号権限を設計する | M4 | Planned |

[全体目次](../../CURRICULUM.md) · 章を移動　[02 通信経路とネットワーク](../../handbook/02-networking/README.md) · [04 主体とアクセス管理](../../handbook/04-identity/README.md)
