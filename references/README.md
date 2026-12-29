# 資料台帳

確認日は日本時間。以下は編集時の参照資料です。記事別の参照先を以下に記録します。テーマ欄は記事の範囲を示します。各資料がその欄の全項目を裏付けるとは限りません。主張ごとの再照合と判定は[初版レビュー](../docs/first-edition.md)で行います。

| 資料 | 版 | 確認日 | 照合した範囲 |
| --- | --- | --- | --- |
| [GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) | オンライン版 | 2026-12-26 | Mermaidの記法。実画面は未確認 |
| [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | オンライン版 | 2026-12-26 | 権限を要求ごとに確認する推奨。構成A、Bの設計に使用 |
| [NIST Incident Response Recommendations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) | SP 800-61 Rev. 3 | 2026-12-26 | 第12章の範囲を検討するため概要を参照 |

[補論「サイバー犯罪の経済学」の参考文献](../docs/cybercrime-economics.md#参考文献)には、取引記録、司法資料、被害統計など23件を収録しています。2026年12月27日に執筆担当のCodexが調査し、集計対象と推定上の制約を本文に記しました。独立レビューは未了です。

2026年12月27日の査読対応で、執筆担当のCodexがFTCの2資料をWeb経由で再照合しました。[ORG-001](../handbook/14-organizational-security/ORG-001.md)の根拠は既知の連絡先で確認するという助言です。[補論の参考文献10](../docs/cybercrime-economics.md#参考文献)では注1にある調査対象と4.8％の定義を確認しました。どちらもコマンドラインからの直接取得ではHTTP 403が返りました。閲覧環境によっては参照できません。

追加時には記事ID、主張、発行元、URLと節番号、版、確認日、確認者、状態（未確認・照合済み・再確認が必要）を記します。更新された資料は差分を確認し、影響する記事を再レビューに戻します。

## FUND-001 資産と保護の目的

2026-12-26に執筆担当のCodexが以下を照合しました。[PR #16](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/16) は利用者のレビューで承認済みです。

| 主張 | 発行元・資料・該当箇所 | 版 | 状態 |
| --- | --- | --- | --- |
| 関係者が価値を置く情報や機能も資産に含む | [NIST Glossary, Asset](https://csrc.nist.gov/glossary/term/asset) の関係者にとっての価値を扱う定義 | オンライン版 | 照合済み |
| 機密性、完全性、可用性の三つの保護目的 | [NIST FIPS 199, Security Objectives](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf) | 2004年2月版、本文2頁 | 照合済み |
| セッションと利用者の関係 | [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) 冒頭の定義 | オンライン版 | 照合済み |

## FUND-002 主体とデータフロー

2026-12-26に執筆担当のCodexが以下を照合しました。[PR #17](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/17) は利用者のレビューで承認済みです。アカウントの共有範囲、企業別の採番、応答の項目、受付番号の例は本書の仮定です。

| 主張 | 発行元・資料・該当箇所 | 版 | 状態 |
| --- | --- | --- | --- |
| 身元とその権限で動く処理の区別 | [RFC Editor, Internet Security Glossary](https://www.rfc-editor.org/rfc/rfc4949.html) の principal と subject（1a） | RFC 4949、第2版、2007年8月。用語の参考資料 | 照合済み |
| 処理や保存先を通るデータの経路 | [OWASP, Threat Modeling Process](https://owasp.org/www-community/Threat_Modeling_Process) の Data Flow Diagrams | オンライン版 | 照合済み |

## FUND-003 信頼境界と強制点

2026-12-26に執筆担当のCodexが以下を照合しました。独立レビューは未了です。

| 主張 | 発行元・資料・該当箇所 | 版 | 状態 |
| --- | --- | --- | --- |
| 信頼の前提が変わる箇所を図に示す | [OWASP, Threat Modeling Process](https://owasp.org/www-community/Threat_Modeling_Process) の Data Flow Diagrams、Privilege Boundary | オンライン版 | 照合済み |
| 資源へのアクセスを実際に制限する強制点 | [NIST Glossary, Policy Enforcement Point](https://csrc.nist.gov/glossary/term/policy_enforcement_point) の SP 800-95 に由来する定義 | オンライン版 | 照合済み |
| 要求ごとの権限確認、画面側の検査の限界 | [OWASP, Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) の Validate the Permissions on Every Request とクライアント側の検査に関する節 | オンライン版 | 照合済み |

## FUND-004 脅威からリスクまで

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[NIST SP 800-30 Rev. 1「Guide for Conducting Risk Assessments」第2章・第3章の脅威、脆弱性、可能性、影響](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf)、[OWASP Threat Modeling Process の脅威分析](https://owasp.org/www-community/Threat_Modeling_Process)。

## FUND-005 攻撃面と侵害範囲

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Attack Surface Analysis Cheat Sheet の Defining the Attack Surface](https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html)。

## FUND-006 守り続ける条件

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Threat Modeling Process のモデル化と脅威分析](https://owasp.org/www-community/Threat_Modeling_Process)、[Leslie Lamport, PlusCal Tutorial, Session 6 の invariant に関する説明](https://lamport.azurewebsites.net/tla/tutorial/session6.html)、[OWASP Authorization Cheat Sheet の要求ごとの権限確認](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)。

## FUND-007 必要な権限の絞り方

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Authorization Cheat Sheet の Least Privileges と Deny by Default](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)、[NIST SP 800-207, Zero Trust Architecture の概要](https://csrc.nist.gov/pubs/sp/800/207/final)。

## FUND-008 障害に強い設計

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Authorization Cheat Sheet の Deny by Default](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)、[OWASP Fail Securely の検査失敗時の扱い](https://owasp.org/www-community/Fail_securely)、[NIST Glossary, Defense in Depth の多層的な対策の定義](https://csrc.nist.gov/glossary/term/defense_in_depth)。

## 図版A 構成Aの読解ガイド

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Threat Modeling Process の Data Flow Diagrams](https://owasp.org/www-community/Threat_Modeling_Process)、[OWASP Authorization Cheat Sheet の対象ごとの権限確認](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)。

## 図版B 構成Bの読解ガイド

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Multi-Tenant Security Cheat Sheet の企業の識別と操作の記録](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html)、[OWASP Authorization Cheat Sheet の権限検査](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)。

## 図版C 構成Cの読解ガイド

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[Kubernetes公式ドキュメント RBAC Good Practices の Workload creation](https://kubernetes.io/docs/concepts/security/rbac-good-practices/)、[NIST SP 800-207 の場所に基づく暗黙の信頼についての説明](https://csrc.nist.gov/pubs/sp/800/207/final)。

## 図版D 構成Dの読解ガイド

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[SLSA v1.1 Verifying Artifacts の来歴の検証と subject の照合](https://slsa.dev/spec/v1.1/verifying-artifacts)。

## 図版E 構成Eの読解ガイド

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[Model Context Protocol 2025-06-18, Server Tools の User Interaction Model](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)、[OWASP Authorization Cheat Sheet の要求ごとの権限確認](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)。

## 演習01 企業追加時の権限表

2026-12-26に執筆担当のCodexが照合済み。独立レビュー待ち。構成、数値、業務上の判断は架空の例です。版番号のないウェブ資料は確認日のオンライン版です。

参考資料　[OWASP Multi-Tenant Security Cheat Sheet の企業の識別と分離](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html)、[OWASP Authorization Cheat Sheet の要求ごとの権限確認と試験](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)。

## part-1

[M2] 01 コンピュータとOS

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [OS-001](../handbook/01-operating-systems/OS-001.md) | CPU、アドレス、スタックとヒープ | [OSTEP Address Spaces](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf)、[Rust Book 4.1](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) |
| [OS-002](../handbook/01-operating-systems/OS-002.md) | プロセス、スレッド、仮想メモリ | [Linux pthreads(7)](https://man7.org/linux/man-pages/man7/pthreads.7.html)、[OSTEP Address Spaces](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf) |
| [OS-003](../handbook/01-operating-systems/OS-003.md) | ユーザー空間とシステムコール | [Linux syscalls(2)](https://man7.org/linux/man-pages/man2/syscalls.2.html)、[Linux path_resolution(7)](https://man7.org/linux/man-pages/man7/path_resolution.7.html)、[Linux open(2) DESCRIPTION](https://man7.org/linux/man-pages/man2/open.2.html) |
| [OS-004](../handbook/01-operating-systems/OS-004.md) | 所有者、グループ、パーミッションとLinux Capabilities | [Linux capabilities(7)](https://man7.org/linux/man-pages/man7/capabilities.7.html)、[Linux path_resolution(7)](https://man7.org/linux/man-pages/man7/path_resolution.7.html) |
| [OS-005](../handbook/01-operating-systems/OS-005.md) | 所有権、借用、unsafeの境界 | [Rust Book 4.1](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)、[Rust Book 20.1](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html) |
| [OS-006](../handbook/01-operating-systems/OS-006.md) | 並行更新と同期 | [Rust Book 16.3](https://doc.rust-lang.org/book/ch16-03-shared-state.html) |
| [OS-007](../handbook/01-operating-systems/OS-007.md) | プロセス分離、サンドボックス、仮想化 | [Docker Engine Security](https://docs.docker.com/engine/security/)、[OSTEP Address Spaces](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf) |

## part-2

[M3] 02 通信経路とネットワーク

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [NET-001](../handbook/02-networking/NET-001.md) | OSI参照モデル、TCP/IP、Ethernet、ARP | [RFC 1122](https://www.rfc-editor.org/rfc/rfc1122)、[RFC 826](https://www.rfc-editor.org/rfc/rfc826) |
| [NET-002](../handbook/02-networking/NET-002.md) | IP、DHCP、ルーティング、NAT、ICMP | [RFC 2131](https://www.rfc-editor.org/rfc/rfc2131)、[RFC 3022](https://www.rfc-editor.org/rfc/rfc3022)、[RFC 1122](https://www.rfc-editor.org/rfc/rfc1122) |
| [NET-003](../handbook/02-networking/NET-003.md) | TCPとUDP、再送と順序 | [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293)、[RFC 768](https://www.rfc-editor.org/rfc/rfc768) |
| [NET-004](../handbook/02-networking/NET-004.md) | DNSの問い合わせとキャッシュ | [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034)、[RFC 4033 §3](https://www.rfc-editor.org/rfc/rfc4033) |
| [NET-005](../handbook/02-networking/NET-005.md) | 要求、応答、ヘッダー、キャッシュ | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)、[RFC 9111 §5.2.2.5](https://www.rfc-editor.org/rfc/rfc9111.html) |
| [NET-006](../handbook/02-networking/NET-006.md) | プロキシ、リバースプロキシ、負荷分散とHTTPS | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)、[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446)、[RFC 6797 §8](https://www.rfc-editor.org/rfc/rfc6797) |
| [NET-007](../handbook/02-networking/NET-007.md) | HTTP/2、HTTP/3、QUIC | [RFC 9113](https://www.rfc-editor.org/rfc/rfc9113)、[RFC 9114](https://www.rfc-editor.org/rfc/rfc9114) |
| [NET-008](../handbook/02-networking/NET-008.md) | 盗聴、改ざん、なりすましとFirewall、VPN、分割 | [RFC 4301](https://www.rfc-editor.org/rfc/rfc4301)、[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446) |
| [NET-009](../handbook/02-networking/NET-009.md) | DoS、DDoSと資源の上限 | [RFC 4732](https://www.rfc-editor.org/rfc/rfc4732) |

## part-3

[M4] 03 暗号技術の使い方

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [CRYPTO-001](../handbook/03-cryptography/CRYPTO-001.md) | 符号化、暗号化、ハッシュ関数 | [OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) |
| [CRYPTO-002](../handbook/03-cryptography/CRYPTO-002.md) | エントロピーと一意性 | [OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)、[RFC 5116](https://www.rfc-editor.org/rfc/rfc5116) |
| [CRYPTO-003](../handbook/03-cryptography/CRYPTO-003.md) | MACと認証付き暗号 | [RFC 5116](https://www.rfc-editor.org/rfc/rfc5116)、[OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html) |
| [CRYPTO-004](../handbook/03-cryptography/CRYPTO-004.md) | 公開鍵暗号、デジタル署名と鍵交換 | [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446)、[OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)、[NIST FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)、[NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final)、[NIST FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) |
| [CRYPTO-005](../handbook/03-cryptography/CRYPTO-005.md) | PKI、証明書の連鎖と名前 | [RFC 9525](https://www.rfc-editor.org/rfc/rfc9525)、[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446) |
| [CRYPTO-006](../handbook/03-cryptography/CRYPTO-006.md) | 鍵交換、相手の認証、通信の保護 | [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446) |
| [CRYPTO-007](../handbook/03-cryptography/CRYPTO-007.md) | ソルト、鍵導出関数（KDF）、照合コスト、Argon2idなどの推奨設定と移行 | [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) |
| [CRYPTO-008](../handbook/03-cryptography/CRYPTO-008.md) | KMS、HSM、ローテーションと廃棄 | [OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)、[OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) |

## part-4

[M5] 04 主体とアクセス管理

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [IAM-001](../handbook/04-identity/IAM-001.md) | Identity、認証、認可、利用記録 | [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)、[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |
| [IAM-002](../handbook/04-identity/IAM-002.md) | パスワード、多要素認証、WebAuthnとパスキー | [OWASP MFA](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)、[W3C WebAuthn Level 2](https://www.w3.org/TR/webauthn-2/) |
| [IAM-003](../handbook/04-identity/IAM-003.md) | Cookie、セッション、トークンとJWT | [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)、[RFC 8725](https://www.rfc-editor.org/rfc/rfc8725) |
| [IAM-004](../handbook/04-identity/IAM-004.md) | ACL、RBAC、ABAC、ReBAC | [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) |
| [IAM-005](../handbook/04-identity/IAM-005.md) | Capability、失効、混乱した代理人と権限昇格 | [AWS IAM Confused deputy](https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html)、[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) |
| [IAM-006](../handbook/04-identity/IAM-006.md) | クライアント、対象資源とスコープ | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| [IAM-007](../handbook/04-identity/IAM-007.md) | OpenID Connect、SAMLとSSO | [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html)、[OWASP SAML Security](https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html) |
| [IAM-008](../handbook/04-identity/IAM-008.md) | APIキー、サービスアカウント、ワークロードID | [OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)、[AWS IAM Best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| [IAM-009](../handbook/04-identity/IAM-009.md) | テナント所属と資源所有者 | [OWASP Multi-Tenant Security](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html)、[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) |

## part-5

[M6] 05 ブラウザとWeb

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [WEB-001](../handbook/05-web-security/WEB-001.md) | 同一オリジンポリシーとCORS | [MDN Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)、[MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) |
| [WEB-002](../handbook/05-web-security/WEB-002.md) | Cookie属性、LocalStorage、SessionStorage、キャッシュ | [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)、[OWASP HTML5 Security](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html)、[RFC 9111](https://www.rfc-editor.org/rfc/rfc9111) |
| [WEB-003](../handbook/05-web-security/WEB-003.md) | CSRFと自動送信される資格情報 | [OWASP CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) |
| [WEB-004](../handbook/05-web-security/WEB-004.md) | HTML注入、DOM、XSSと出力文脈 | [OWASP XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) |
| [WEB-005](../handbook/05-web-security/WEB-005.md) | CSP、クリックジャッキング、HTTPセキュリティヘッダー | [OWASP CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)、[MDN frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)、[MDN frame-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src) |
| [WEB-006](../handbook/05-web-security/WEB-006.md) | オープンリダイレクトと戻り先 | [OWASP Redirects](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) |
| [WEB-007](../handbook/05-web-security/WEB-007.md) | アップロード、配信元、ダウンロード | [OWASP File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)、[OWASP XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) |

## part-6

[M7] 06 アプリケーションとAPI

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [API-001](../handbook/06-api-security/API-001.md) | 入力検証、型、未知の属性と一括代入 | [OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)、[OWASP Mass Assignment](https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html) |
| [API-002](../handbook/06-api-security/API-002.md) | SQLインジェクションとパラメーター化 | [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) |
| [API-003](../handbook/06-api-security/API-003.md) | OSコマンドとテンプレートへの注入、出力処理 | [OWASP OS Command Injection Defense](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html)、[OWASP XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) |
| [API-004](../handbook/06-api-security/API-004.md) | パストラバーサルとファイル参照 | [OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)、[OWASP File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) |
| [API-005](../handbook/06-api-security/API-005.md) | SSRF、外部実体参照（XXE）と通信制御 | [OWASP SSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)、[OWASP XXE Prevention](https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html) |
| [API-006](../handbook/06-api-security/API-006.md) | 安全でないデシリアライズとRCEという結果 | [OWASP Deserialization](https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html) |
| [API-007](../handbook/06-api-security/API-007.md) | IDOR、BOLA、BFLAとアクセス制御の不備 | [OWASP API Security 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)、[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) |
| [API-008](../handbook/06-api-security/API-008.md) | レート制限と資源枯渇 | [OWASP API Security 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)、[OWASP GraphQL](https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html) |
| [API-009](../handbook/06-api-security/API-009.md) | 業務ロジック、競合、TOCTOU、冪等性 | [MITRE CWE 367](https://cwe.mitre.org/data/definitions/367.html)、[PostgreSQL 17 13.2](https://www.postgresql.org/docs/17/transaction-iso.html)、[RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) |
| [API-010](../handbook/06-api-security/API-010.md) | REST、GraphQL、gRPC | [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)、[OWASP GraphQL](https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html)、[gRPC Authentication](https://grpc.io/docs/guides/auth/) |
| [API-011](../handbook/06-api-security/API-011.md) | WebSocketとWebhook | [OWASP WebSocket](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html)、[GitHub Webhooks](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks) |
| [API-012](../handbook/06-api-security/API-012.md) | 例外、エラー応答と機密情報 | [OWASP Error Handling](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |

## part-7

[M7] 07 データとデータベース

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [DATA-001](../handbook/07-data-security/DATA-001.md) | 個人情報、利用目的とデータの寿命 | [NIST Privacy Framework](https://www.nist.gov/privacy-framework)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |
| [DATA-002](../handbook/07-data-security/DATA-002.md) | PostgreSQLの権限と行レベルセキュリティ | [PostgreSQL 17 5.9](https://www.postgresql.org/docs/17/ddl-rowsecurity.html)、[OWASP Multi-Tenant Security](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html) |
| [DATA-003](../handbook/07-data-security/DATA-003.md) | トランザクション、分離レベル、制約 | [PostgreSQL 17 13.2](https://www.postgresql.org/docs/17/transaction-iso.html) |
| [DATA-004](../handbook/07-data-security/DATA-004.md) | 転送時と保存時の暗号化、マスキング | [OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)、[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |
| [DATA-005](../handbook/07-data-security/DATA-005.md) | バックアップ、復元と保持方針 | [PostgreSQL 17 Backup](https://www.postgresql.org/docs/17/backup.html)、[NIST SP 800-34 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf) |

## part-8

[M8] 08 クラウド基盤

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [CLOUD-001](../handbook/08-cloud-security/CLOUD-001.md) | 責任共有モデル、IAMと開発・本番の分離 | [AWS Shared Responsibility](https://aws.amazon.com/compliance/shared-responsibility-model/)、[AWS IAM Best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| [CLOUD-002](../handbook/08-cloud-security/CLOUD-002.md) | VPC、Security Group、ネットワークACL | [Amazon VPC Security](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html) |
| [CLOUD-003](../handbook/08-cloud-security/CLOUD-003.md) | オブジェクトストレージ、CDN、WAF | [CloudFront OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)、[RFC 9111](https://www.rfc-editor.org/rfc/rfc9111) |
| [CLOUD-004](../handbook/08-cloud-security/CLOUD-004.md) | サーバーレス、インスタンスメタデータ、秘密管理 | [EC2 IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)、[OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) |
| [CLOUD-005](../handbook/08-cloud-security/CLOUD-005.md) | Infrastructure as Code、設定のずれ、監査ログ | [CloudFormation Drift](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)、[AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html) |

## part-9

[M8] 09 コンテナと仮想化

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [CTR-001](../handbook/09-container-security/CTR-001.md) | Docker、レジストリ、イメージと実行設定 | [Docker Build](https://docs.docker.com/build/building/best-practices/)、[Docker Engine Security](https://docs.docker.com/engine/security/) |
| [CTR-002](../handbook/09-container-security/CTR-002.md) | Namespace、cgroupsと仮想マシンの違い | [Docker Engine Security](https://docs.docker.com/engine/security/) |
| [CTR-003](../handbook/09-container-security/CTR-003.md) | Rootless、seccomp、AppArmorとSELinux | [Docker Rootless](https://docs.docker.com/engine/security/rootless/)、[Kubernetes Linux kernel security](https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/) |
| [CTR-004](../handbook/09-container-security/CTR-004.md) | 制御面、サービスアカウントとRBAC | [Kubernetes RBAC](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) |
| [CTR-005](../handbook/09-container-security/CTR-005.md) | Pod SecurityとNetwork Policy | [Kubernetes Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/)、[Kubernetes Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) |

## part-10

[M9] 10 ソフトウェアの供給網

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [SC-001](../handbook/10-supply-chain/SC-001.md) | Git、GitHub、リポジトリ権限、ブランチ保護とコードレビュー | [GitHub Branch Protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)、[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) |
| [SC-002](../handbook/10-supply-chain/SC-002.md) | 依存関係の混同、類似名とロックファイル | [npm CLI 11](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)、[OWASP Software Supply Chain Security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html) |
| [SC-003](../handbook/10-supply-chain/SC-003.md) | CI/CD、GitHub Actionsと外部アクション | [GitHub Actions Secure use](https://docs.github.com/en/actions/reference/security/secure-use) |
| [SC-004](../handbook/10-supply-chain/SC-004.md) | CI/CDのOIDCと配備条件 | [GitHub Actions OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) |
| [SC-005](../handbook/10-supply-chain/SC-005.md) | SBOM、SCAと脆弱性管理 | [OWASP Software Supply Chain Security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html)、[OWASP Vulnerable Dependency Management](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html) |
| [SC-006](../handbook/10-supply-chain/SC-006.md) | 秘密の検出、SAST、DASTの対象と限界 | [OWASP Source Code Analysis](https://owasp.org/www-community/Source_Code_Analysis_Tools)、[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)、[OWASP Software Supply Chain Security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html) |
| [SC-007](../handbook/10-supply-chain/SC-007.md) | 署名、来歴、再現可能ビルド、SLSA | [SLSA v1.1 Verifying artifacts](https://slsa.dev/spec/v1.1/verifying-artifacts)、[Reproducible Builds Definition](https://reproducible-builds.org/docs/definition/) |

## part-11

[M10] 11 設計と脅威モデリング

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [ARCH-001](../handbook/11-security-architecture/ARCH-001.md) | データフロー図、境界、信頼基盤（TCB） | [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)、[NIST Glossary TCB](https://csrc.nist.gov/glossary/term/trusted_computing_base) |
| [ARCH-002](../handbook/11-security-architecture/ARCH-002.md) | STRIDE、悪用事例と攻撃木の読み方 | [Microsoft STRIDE](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats)、[Schneier Attack Trees 1999](https://www.schneier.com/academic/archives/1999/12/attack_trees.html) |
| [ARCH-003](../handbook/11-security-architecture/ARCH-003.md) | リスク評価、要件、不変条件 | [NIST SP 800-30 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf)、[NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) |
| [ARCH-004](../handbook/11-security-architecture/ARCH-004.md) | 完全仲介、参照モニター、最小権限、職務分離 | [NIST Glossary Reference Monitor](https://csrc.nist.gov/glossary/term/reference_monitor)、[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)、[NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) |
| [ARCH-005](../handbook/11-security-architecture/ARCH-005.md) | ゼロトラストアーキテクチャと設計パターン | [NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final)、[NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) |
| [ARCH-006](../handbook/11-security-architecture/ARCH-006.md) | 遅延、部分故障と失効 | [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)、[NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final) |
| [ARCH-007](../handbook/11-security-architecture/ARCH-007.md) | 状態遷移、不変条件と反例 | [PlusCal Tutorial 6](https://lamport.azurewebsites.net/tla/tutorial/session6.html) |
| [ARCH-008](../handbook/11-security-architecture/ARCH-008.md) | 証拠、残存リスクと担当者 | [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)、[OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling) |

## part-12

[M11] 12 検知と復旧

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [IR-001](../handbook/12-incident-response/IR-001.md) | ログ、時刻、相関IDと保全 | [OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)、[AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html) |
| [IR-002](../handbook/12-incident-response/IR-002.md) | SIEM、IDS、IPS、EDRの観測点、ARTEXの悪用と防御、おとりの隔離と検知 | [NIST SP 800-94](https://csrc.nist.gov/pubs/sp/800/94/final)、[Microsoft Defender EDR](https://learn.microsoft.com/en-us/defender-endpoint/overview-endpoint-detection-response)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)、[Google Threat Intelligence Group 2026-10-30 Introduction、Five Layers of Defense](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks)、[Microsoft 2026-11-25 ARTEXの挙動と検知](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)、[CERT-EU 2026-11-05 規模と速度](https://cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex)、[FBI FLASH-20261113-001 pp.9–10 公開範囲と権限](https://www.ic3.gov/csa/2026/261113.pdf)、[NIST SP 800-53 Rev.5 SC-26 Decoys](https://csrc.nist.gov/CSRC/media/Projects/risk-management/800-53%20Downloads/800-53r5/SP_800-53_v5_1-derived-OSCAL.pdf#page=325)、[MITRE D3FEND D3-DF Decoy File](https://d3fend.mitre.org/technique/d3f:DecoyFile/)、[Microsoft Defender for Identity Entity tags](https://learn.microsoft.com/en-us/defender-for-identity/entity-tags) |
| [IR-003](../handbook/12-incident-response/IR-003.md) | 分類、証拠保全とデジタルフォレンジックの基礎 | [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final)、[NIST SP 800-61 Rev.3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) |
| [IR-004](../handbook/12-incident-response/IR-004.md) | 影響調査、隔離、原因の除去 | [NIST SP 800-61 Rev.3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)、[OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) |
| [IR-005](../handbook/12-incident-response/IR-005.md) | 災害復旧、RTO、RPO、事業継続とサイバーレジリエンス | [NIST SP 800-34 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf)、[PostgreSQL 17 Backup](https://www.postgresql.org/docs/17/backup.html)、[NIST SP 800-160 Vol. 2 Rev. 1 Abstract](https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final)、[Microsoft Entra 緊急アクセスの認証方法](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)、[CISA StopRansomware Guide p.5 バックアップ（検索抜粋で照合）](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf#page=5)、[NIST SP 800-61 Rev. 3 RC.RP-03〜05](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf#page=42) |
| [IR-006](../handbook/12-incident-response/IR-006.md) | ポストモーテムと再発防止 | [NIST SP 800-61 Rev.3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |

## part-13

[M12] 13 AIエージェント

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [AI-001](../handbook/13-ai-security/AI-001.md) | LLM、指示とデータ、直接・間接のプロンプト注入 | [OWASP LLM Prompt Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)、[OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) |
| [AI-002](../handbook/13-ai-security/AI-002.md) | RAG、コンテキストの秘密と記憶の完全性 | [OWASP RAG Security](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html)、[OWASP LLM Prompt Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) |
| [AI-003](../handbook/13-ai-security/AI-003.md) | MCP、クライアントとサーバーの境界 | [MCP 2025-06-18 Tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)、[OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) |
| [AI-004](../handbook/13-ai-security/AI-004.md) | エージェント間の委譲、Capabilityとサンドボックス | [OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)、[AWS IAM Confused deputy](https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html) |
| [AI-005](../handbook/13-ai-security/AI-005.md) | 承認対象と実行内容の一致、方針の強制 | [MCP 2025-06-18 Tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)、[OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) |
| [AI-006](../handbook/13-ai-security/AI-006.md) | ワークフローの脅威モデルと監査可能性 | [OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |
| [AI-007](../handbook/13-ai-security/AI-007.md) | AI生成コードとモデルの供給網 | [OWASP LLM03 2025](https://genai.owasp.org/llmrisk/llm032025-supply-chain/)、[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) |

## part-14

[M13] 14 人と組織

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [ORG-001](../handbook/14-organizational-security/ORG-001.md) | ソーシャルエンジニアリング、フィッシングと教育 | [FTC Recognize and Avoid Phishing](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)、[NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) |
| [ORG-002](../handbook/14-organizational-security/ORG-002.md) | 入退室、端末管理、異動と退職 | [NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) |
| [ORG-003](../handbook/14-organizational-security/ORG-003.md) | ガバナンス、方針、リスク管理、コンプライアンス | [NIST CSF 2.0](https://www.nist.gov/cyberframework)、[NIST SP 800-30 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf) |
| [ORG-004](../handbook/14-organizational-security/ORG-004.md) | 報告、調整、公表と責任分担 | [OWASP Vulnerability Disclosure](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html)、[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) |

## part-15

[M14] 15 事例研究と総合演習

2026-12-26に執筆担当のCodexが下記資料を参照。版の明記がないものは確認日のオンライン版です。照合範囲は各資料に対応する概念に限ります。例題と採点基準は本書独自の設計で、独立レビューは未了です。

| 記事 | 参照テーマ | 資料 |
| --- | --- | --- |
| [LAB-001](../handbook/15-synthesis/LAB-001.md) | 公式報告の事実と架空構成への類推 | [GitHub October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/) |
| [LAB-002](../handbook/15-synthesis/LAB-002.md) | 新しい連携先を追加する変更案 | [OWASP Multi-Tenant Security](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html)、[OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) |
| [LAB-003](../handbook/15-synthesis/LAB-003.md) | 合成ログと企業別の影響 | [NIST SP 800-61 Rev.3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)、[NIST SP 800-34 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf) |

## 基礎範囲の照合と追加演習

2026年12月29日に執筆担当のCodexが[照合表](../docs/coverage.md)の各行に記した資料の該当分類と、以下の範囲を確認しました。版の指定がないものは同日のオンライン版です。照合済みの範囲は分類と概念です。事例、期限、確率、採点は教材独自の仮定で、独立レビューは未実施です。

| 記事 | 発行元と参照箇所 | 照合した内容 |
| --- | --- | --- |
| FUND-008 | [Saltzer・Schroeder 1975年 Section I](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html) | 八つの設計原則 |
| API-001、API-005、API-008 | OWASP API Security 2023 [API9](https://owasp.org/API-Security/editions/2023/en/0xa9-improper-inventory-management/)、[API10](https://owasp.org/API-Security/editions/2023/en/0xaa-unsafe-consumption-of-apis/)、[API6](https://owasp.org/API-Security/editions/2023/en/0xa6-unrestricted-access-to-sensitive-business-flows/) | 旧版の管理、外部応答の検証、業務機能の過剰利用 |
| API-007 | [OWASP Transaction Authorization 1.1、2.6](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) | 重要な取引内容の確認と変更の防止 |
| DATA-001 | [NIST IR 8053、2015年版](https://nvlpubs.nist.gov/nistpubs/ir/2015/NIST.IR.8053.pdf) | 再識別の可能性と軽減策 |
| SC-005 | FIRST [CVSS 4.0 Base](https://www.first.org/cvss/v4.0/specification-document)、[EPSS](https://www.first.org/epss/)、[CISA KEV 公開データの説明](https://github.com/cisagov/kev-data) | 技術的深刻度、30日間の推定、悪用実績の違い |
| ORG-003 | [NIST CSF 2.0 ID.RA-05](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) | 可能性と影響を使ったリスク判断。費用の計算式は本書の例 |

## Lab 01

2026年12月29日に執筆担当のCodexが[第01章の実験](../exercises/part-1.md)について Linux man-pages オンライン版を照合しました。OS-004 と OS-007 の補足です。独立レビューは未実施です。

| 資料 | 照合済みの範囲 |
| --- | --- |
| [path_resolution(7) Step 2](https://man7.org/linux/man-pages/man7/path_resolution.7.html) | 経路上のディレクトリの検索 |
| [rename(2) ERRORS](https://man7.org/linux/man-pages/man2/rename.2.html) | 親に対する書き込みや検索の権限不足 |
| [chmod(2) DESCRIPTION](https://man7.org/linux/man-pages/man2/chmod.2.html) | 所有者によるモード変更 |
