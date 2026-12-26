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
| 基本ソフト | Operating System (OS) | 実行と資源を管理するソフトウェア | [OS-001](../handbook/01-operating-systems/README.md) |
| 名前解決 | Domain Name System (DNS) | 名前に対応する情報を引く仕組み | [NET-004](../handbook/02-networking/README.md) |
| 通信路の保護 | Transport Layer Security (TLS) | 通信相手や通信内容を保護する仕組み | [CRYPTO-006](../handbook/03-cryptography/README.md) |
| 認証 | Authentication | 名乗った主体かを確かめること | [IAM-001](../handbook/04-identity/README.md) |
| 認可 | Authorization | 主体に操作を許すか決めること | [IAM-001](../handbook/04-identity/README.md) |
| テナント | Tenant | サービス内で分離する企業などの単位 | [IAM-009](../handbook/04-identity/README.md) |
| 呼び出し口 | Application Programming Interface (API) | 別の処理から機能を使うための取り決め | [API-010](../handbook/06-api-security/README.md) |
| 遠隔コード実行 | Remote Code Execution (RCE) | 離れた場所からコードを実行できること | [API-006](../handbook/06-api-security/README.md) |
| 権限管理 | Identity and Access Management (IAM) | 主体とアクセス権を管理する仕組み | [CLOUD-001](../handbook/08-cloud-security/README.md) |
| 仮想ネットワーク | Virtual Private Cloud (VPC) | クラウド内の論理的なネットワーク区画 | [CLOUD-002](../handbook/08-cloud-security/README.md) |
| 大規模言語モデル | Large Language Model (LLM) | 言語を処理するモデル | [AI-001](../handbook/13-ai-security/README.md) |
| ツール連携 | Model Context Protocol (MCP) | 外部機能などを利用するための規約 | [AI-003](../handbook/13-ai-security/README.md) |

[全体目次](../CURRICULUM.md)
