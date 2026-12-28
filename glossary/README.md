# 用語集の初期索引

ここでは教科書内の表記を決めます。リンクは担当記事を指します。未執筆の場合は章の目次を開きます。新語は日本語、英語の正式名と略語、短い意味、担当IDの順に登録します。別名は同じ行に併記し、意味が異なる場合は分野を添えて行を分けます。定義の変更時には利用箇所を検索し、担当記事の出典と一緒に確認します。

| 用語 | 英語 | 本書での意味 | 担当 |
| --- | --- | --- | --- |
| 資産 | Asset | 守る価値のある情報や機能 | [FUND-001](../handbook/00-fundamentals/FUND-001.md) |
| 機密性・完全性・可用性 | Confidentiality, Integrity, Availability (CIA) | 誰に見えるか、不正な変更や破壊を防げるか、必要なときに使えるか | [FUND-001](../handbook/00-fundamentals/FUND-001.md) |
| 主体 | Principal | 操作を許すか判断する基準となる身元 | [FUND-002](../handbook/00-fundamentals/FUND-002.md) |
| 実行主体 | Subject | 主体に与えられた権限で動く処理 | [FUND-002](../handbook/00-fundamentals/FUND-002.md) |
| データフロー | Data flow | データが送り手から受け取り手へ移る経路 | [FUND-002](../handbook/00-fundamentals/FUND-002.md) |
| 信頼境界 | Trust Boundary | データや相手を信用する前提が変わる場所 | [FUND-003](../handbook/00-fundamentals/FUND-003.md) |
| 強制点 | Policy Enforcement Point | 許可や拒否の判断を実際の処理に反映する箇所 | [FUND-003](../handbook/00-fundamentals/FUND-003.md) |
| 脅威 | Threat | 損害につながり得る事象や状況 | [FUND-004](../handbook/00-fundamentals/FUND-004.md) |
| 脅威主体 | Threat actor | 意図して害を及ぼそうとする人や集団 | [FUND-004](../handbook/00-fundamentals/FUND-004.md) |
| 脆弱性 | Vulnerability | 損害を招き得る弱点 | [FUND-004](../handbook/00-fundamentals/FUND-004.md) |
| 攻撃 | Attack | 保護を破ろうとする意図的な行為 | [FUND-004](../handbook/00-fundamentals/FUND-004.md) |
| リスク | Risk | 起こりやすさと影響を合わせた懸念の大きさ | [FUND-004](../handbook/00-fundamentals/FUND-004.md) |
| 攻撃面 | Attack surface | 入出力の経路とそれを保護する処理の全体 | [FUND-005](../handbook/00-fundamentals/FUND-005.md) |
| 攻撃ベクトル | Attack vector | 攻撃が資産に及ぶ経路や手段 | [FUND-005](../handbook/00-fundamentals/FUND-005.md) |
| 影響範囲 | Blast radius | 一つの侵害が影響し得る範囲 | [FUND-005](../handbook/00-fundamentals/FUND-005.md) |
| 脅威モデル | Threat model | 資産や脅威と防御の前提をまとめたもの | [FUND-006](../handbook/00-fundamentals/FUND-006.md) |
| 不変条件 | Invariant | 対象となるすべての状態で成立する条件 | [FUND-006](../handbook/00-fundamentals/FUND-006.md) |
| 最小権限 | Least privilege | 必要な操作を対象と期間を絞って許す原則 | [FUND-007](../handbook/00-fundamentals/FUND-007.md) |
| 職務分離 | Separation of duties | 一人で重要な手続きを完結できないよう仕事を分けること | [FUND-007](../handbook/00-fundamentals/FUND-007.md) |
| ゼロトラスト | Zero trust | ネットワークの場所などだけで信頼を与えない考え方 | [FUND-007](../handbook/00-fundamentals/FUND-007.md) |
| 安全な初期設定 | Secure by default | 初期状態から保護が働く設定 | [FUND-008](../handbook/00-fundamentals/FUND-008.md) |
| 安全側に失敗する設計 | Fail secure | 失敗時にも保護すべき条件を守る設計 | [FUND-008](../handbook/00-fundamentals/FUND-008.md) |
| 多層防御 | Defense in depth | 複数の層で異なる対策を組み合わせること | [FUND-008](../handbook/00-fundamentals/FUND-008.md) |
| 基本ソフト | Operating System (OS) | 実行と資源を管理するソフトウェア | [OS-001](../handbook/01-operating-systems/OS-001.md) |
| 名前解決 | Domain Name System (DNS) | 名前に対応する情報を引く仕組み | [NET-004](../handbook/02-networking/NET-004.md) |
| 通信路の保護 | Transport Layer Security (TLS) | 通信相手や通信内容を保護する仕組み | [CRYPTO-006](../handbook/03-cryptography/CRYPTO-006.md) |
| 認証 | Authentication | 名乗った主体かを確かめること | [IAM-001](../handbook/04-identity/IAM-001.md) |
| 認可 | Authorization | 主体に操作を許すか決めること | [IAM-001](../handbook/04-identity/IAM-001.md) |
| テナント | Tenant | サービス内で分離する企業などの単位 | [IAM-009](../handbook/04-identity/IAM-009.md) |
| 呼び出し口 | Application Programming Interface (API) | 別の処理から機能を使うための取り決め | [API-010](../handbook/06-api-security/API-010.md) |
| 遠隔コード実行 | Remote Code Execution (RCE) | 離れた場所からコードを実行できること | [API-006](../handbook/06-api-security/API-006.md) |
| 権限管理 | Identity and Access Management (IAM) | 主体とアクセス権を管理する仕組み | [CLOUD-001](../handbook/08-cloud-security/CLOUD-001.md) |
| 仮想ネットワーク | Virtual Private Cloud (VPC) | クラウド内の論理的なネットワーク区画 | [CLOUD-002](../handbook/08-cloud-security/CLOUD-002.md) |
| 大規模言語モデル | Large Language Model (LLM) | 言語を処理するモデル | [AI-001](../handbook/13-ai-security/AI-001.md) |
| ツール連携 | Model Context Protocol (MCP) | 外部機能などを利用するための規約 | [AI-003](../handbook/13-ai-security/AI-003.md) |
| 仮想メモリ | Virtual memory | 仮想アドレスを実際の記憶領域に対応付ける仕組み | [OS-002](../handbook/01-operating-systems/OS-002.md) |
| システムコール | System call | カーネルに操作を依頼する入口 | [OS-003](../handbook/01-operating-systems/OS-003.md) |
| 競合状態 | Race condition | 処理の順番で結果が変わる状態 | [OS-006](../handbook/01-operating-systems/OS-006.md) |
| アドレス変換 | Network Address Translation (NAT) | ネットワークをまたぐ際にアドレスを変換する仕組み | [NET-002](../handbook/02-networking/NET-002.md) |
| 伝送制御プロトコル | Transmission Control Protocol (TCP) | 順序のあるバイト列を送る通信規約 | [NET-003](../handbook/02-networking/NET-003.md) |
| データグラム通信 | User Datagram Protocol (UDP) | 個々のメッセージを配送する通信規約 | [NET-003](../handbook/02-networking/NET-003.md) |
| ウェブの通信規約 | Hypertext Transfer Protocol (HTTP) | 要求と応答をやり取りする規約 | [NET-005](../handbook/02-networking/NET-005.md) |
| 認証暗号 | Authenticated Encryption with Associated Data (AEAD) | 本文を隠し関連データと一緒に検証する仕組み | [CRYPTO-003](../handbook/03-cryptography/CRYPTO-003.md) |
| 公開鍵基盤 | Public Key Infrastructure (PKI) | 証明書などを通して公開鍵と主体の対応を扱う基盤 | [CRYPTO-005](../handbook/03-cryptography/CRYPTO-005.md) |
| 鍵導出関数 | Key Derivation Function (KDF) | 入力から用途に合う鍵などを導く関数 | [CRYPTO-007](../handbook/03-cryptography/CRYPTO-007.md) |
| 多要素認証 | Multi-Factor Authentication (MFA) | 異なる種類の要素を組み合わせる本人確認 | [IAM-002](../handbook/04-identity/IAM-002.md) |
| セッション | Session | 主体に結び付けた一連のやり取り | [IAM-003](../handbook/04-identity/IAM-003.md) |
| 役割ベースのアクセス制御 | Role-Based Access Control (RBAC) | 役割に対する許可で操作範囲を定める方式 | [IAM-004](../handbook/04-identity/IAM-004.md) |
| オリジン | Origin | 通常は方式とホストとポートで区別する出所 | [WEB-001](../handbook/05-web-security/WEB-001.md) |
| オリジン間の共有 | Cross-Origin Resource Sharing (CORS) | 別の出所への応答の公開条件を伝える仕組み | [WEB-001](../handbook/05-web-security/WEB-001.md) |
| サイトをまたぐ要求の偽造 | Cross-Site Request Forgery (CSRF) | 自動送信される資格などを利用した意図しない要求 | [WEB-003](../handbook/05-web-security/WEB-003.md) |
| クロスサイトスクリプティング | Cross-Site Scripting (XSS) | 信頼できない内容がページのコードとして動く問題 | [WEB-004](../handbook/05-web-security/WEB-004.md) |
| 対象ごとの認可漏れ | Broken Object Level Authorization (BOLA) | 個別資源への操作を適切に制限できない問題 | [API-007](../handbook/06-api-security/API-007.md) |
| 機能ごとの認可漏れ | Broken Function Level Authorization (BFLA) | 機能を使える主体を適切に制限できない問題 | [API-007](../handbook/06-api-security/API-007.md) |
| 冪等性 | Idempotency | 同じ操作の繰り返しで意図した効果が変わらない性質 | [API-009](../handbook/06-api-security/API-009.md) |
| 行レベルセキュリティ | Row-Level Security (RLS) | データベースで行ごとのアクセスを制限する仕組み | [DATA-002](../handbook/07-data-security/DATA-002.md) |
| 復元 | Restore | 保管した記録から状態を戻す作業 | [DATA-005](../handbook/07-data-security/DATA-005.md) |
| 構成のずれ | Configuration drift | 宣言した構成と実際の構成との差 | [CLOUD-005](../handbook/08-cloud-security/CLOUD-005.md) |
| 名前空間 | Namespace | 処理から見える資源の範囲を分ける仕組み | [CTR-002](../handbook/09-container-security/CTR-002.md) |
| ソフトウェア部品表 | Software Bill of Materials (SBOM) | 成果物を構成する部品や版の記録 | [SC-005](../handbook/10-supply-chain/SC-005.md) |
| 来歴 | Provenance | 成果物の生成過程を追う記録 | [SC-007](../handbook/10-supply-chain/SC-007.md) |
| 信頼基盤 | Trusted Computing Base (TCB) | 保護の保証を支える仕組みの集合 | [ARCH-001](../handbook/11-security-architecture/ARCH-001.md) |
| 監査証跡 | Audit trail | 操作と結果をたどるための記録 | [IR-001](../handbook/12-incident-response/IR-001.md) |
| AIエージェント | AI agent | 目標に沿って次の操作を選び、ツールの実行結果に応じて判断を更新する仕組み | [IR-002](../handbook/12-incident-response/IR-002.md) |
| ディセプション技術 | Deception technology | おとりを使って不審な操作を検知し、誘導や分析を行う防御 | [IR-002](../handbook/12-incident-response/IR-002.md#ディセプション技術で何を検知できるか) |
| ハニートークン | Honeytoken | 使用を検知するために用意した業務で使わない識別情報など | [IR-002](../handbook/12-incident-response/IR-002.md#ディセプション技術で何を検知できるか) |
| ハニーポット | Honeypot | 接続や操作を観測するためのおとりのシステム | [IR-002](../handbook/12-incident-response/IR-002.md#ディセプション技術で何を検知できるか) |
| 目標復旧時間 | Recovery Time Objective (RTO) | 業務を再開するまでの時間の目標 | [IR-005](../handbook/12-incident-response/IR-005.md) |
| 目標復旧時点 | Recovery Point Objective (RPO) | どの時点までの記録を復元するかの目標 | [IR-005](../handbook/12-incident-response/IR-005.md) |
| サイバーレジリエンス | Cyber resiliency | 侵害や障害を予見し、持ちこたえ、回復し、経験に応じて適応する力 | [IR-005](../handbook/12-incident-response/IR-005.md#サイバーレジリエンス) |
| 縮退運転 | Degraded operation | 機能や対象を絞って重要な業務を継続する運転方法 | [IR-005](../handbook/12-incident-response/IR-005.md#サイバーレジリエンス) |
| 検索拡張生成 | Retrieval-Augmented Generation (RAG) | 検索で得た資料を回答の生成に使う方式 | [AI-002](../handbook/13-ai-security/AI-002.md) |
| ガバナンス | Governance | 方針の決定と監督に関する責任の仕組み | [ORG-003](../handbook/14-organizational-security/ORG-003.md) |
| 脆弱性の識別子 | CVE ID | 個別の脆弱性について製品の告知と手元の台帳を照合する番号 | [SC-005](../handbook/10-supply-chain/SC-005.md) |
| 弱点の分類 | CWE | 認可の欠落など、問題の種類を表す共通の分類 | [SC-005](../handbook/10-supply-chain/SC-005.md) |
| 再識別 | Re-identification | 加工した情報から、他の情報との照合などで個人を再び特定すること | [DATA-001](../handbook/07-data-security/DATA-001.md) |

[全体目次](../CURRICULUM.md)
