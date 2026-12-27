# 初版候補の記事別確認表

各行で本文、前提ID、到達目標を照合します。章の冒頭の資料台帳と演習も開き、[技術レビュー記録](review-checklist.md)に対象コミットと判定を残してください。状態は初版候補の準備時点の記録です。正式な進捗は各章の目次で管理します。

## 00 守る対象と設計原則

[目次](../handbook/00-fundamentals/README.md) · [資料](../references/README.md) · [演習](../exercises/tenant.md) · [PR #29](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/29)（第00章は下記各PRと図版・演習に分割）

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [FUND-001 資産と保護の目的](../handbook/00-fundamentals/FUND-001.md) | なし | 閲覧、改ざん、停止の影響を分ける | Reviewed |
| [FUND-002 主体とデータフロー](../handbook/00-fundamentals/FUND-002.md) | FUND-001 | 図の矢印に主体とデータを書く | Reviewed |
| [FUND-003 信頼境界と強制点](../handbook/00-fundamentals/FUND-003.md) | FUND-002 | 検査を担う部品を指定する | Technical Review |
| [FUND-004 脅威からリスクまで](../handbook/00-fundamentals/FUND-004.md) | FUND-003 | 可能性と影響を根拠付きで評価する | Technical Review |
| [FUND-005 攻撃面と侵害範囲](../handbook/00-fundamentals/FUND-005.md) | FUND-004 | 到達可能な資産と範囲外の資産を分ける | Technical Review |
| [FUND-006 守り続ける条件](../handbook/00-fundamentals/FUND-006.md) | FUND-005 | 業務要件を検査可能な条件に直す | Technical Review |
| [FUND-007 必要な権限の絞り方](../handbook/00-fundamentals/FUND-007.md) | FUND-006 | 主体ごとに不要な操作を除く | Technical Review |
| [FUND-008 障害に強い設計](../handbook/00-fundamentals/FUND-008.md) | FUND-007 | 設計段階で利便性と拒否時の損失を比較する | Technical Review |

[FUND-001](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/16) · [FUND-002](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/17) · [FUND-003](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/18) · [FUND-004](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/19) · [FUND-005](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/20) · [FUND-006](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/21) · [FUND-007](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/22) · [FUND-008](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/23)

## 01 コンピュータとOS

[目次](../handbook/01-operating-systems/README.md) · [資料](../references/README.md#part-1) · [演習](../exercises/part-1.md) · [原稿 #31](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/31) · [技術解説 #63](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/63)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [OS-001 命令とメモリ](../handbook/01-operating-systems/OS-001.md) | FUND-008 | 値の寿命と格納場所を追う | Technical Review |
| [OS-002 並行する実行単位](../handbook/01-operating-systems/OS-002.md) | OS-001 | 共有される状態を図示する | Technical Review |
| [OS-003 カーネルへの依頼](../handbook/01-operating-systems/OS-003.md) | OS-002 | 操作を許可する位置を示す | Technical Review |
| [OS-004 ファイルへの権限](../handbook/01-operating-systems/OS-004.md) | OS-003 | 実行主体の読み書きを判定する | Technical Review |
| [OS-005 メモリ安全性とRust](../handbook/01-operating-systems/OS-005.md) | OS-004 | 安全性の前提をレビューする | Technical Review |
| [OS-006 競合状態](../handbook/01-operating-systems/OS-006.md) | OS-005 | 結果が変わる実行順を指摘する | Technical Review |
| [OS-007 隔離の単位](../handbook/01-operating-systems/OS-007.md) | OS-006 | 共有する資源と残る影響を比べる | Technical Review |

## 02 通信経路とネットワーク

[目次](../handbook/02-networking/README.md) · [資料](../references/README.md#part-2) · [演習](../exercises/part-2.md) · [原稿 #33](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/33) · [技術解説 #65](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/65)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [NET-001 層と隣接通信](../handbook/02-networking/NET-001.md) | FUND-008 | 宛先の種類を層ごとに分ける | Technical Review |
| [NET-002 経路の選択](../handbook/02-networking/NET-002.md) | NET-001 | アドレスが変わる区間を描く | Technical Review |
| [NET-003 配送の性質](../handbook/02-networking/NET-003.md) | NET-002 | アプリが補う保証を挙げる | Technical Review |
| [NET-004 名前解決](../handbook/02-networking/NET-004.md) | NET-003 | 回答を信用する箇所を示す | Technical Review |
| [NET-005 HTTPの往復](../handbook/02-networking/NET-005.md) | NET-004 | 機密情報の通過点を示す | Technical Review |
| [NET-006 中継と終端](../handbook/02-networking/NET-006.md) | NET-005 | TLSの終端と再接続を区別する | Technical Review |
| [NET-007 多重化と通信方式](../handbook/02-networking/NET-007.md) | NET-006 | 接続とストリームの障害範囲を比べる | Technical Review |
| [NET-008 通信の制限](../handbook/02-networking/NET-008.md) | NET-007 | 許可経路と保護の限界を記す | Technical Review |
| [NET-009 通信量と可用性](../handbook/02-networking/NET-009.md) | NET-008 | 飽和を検知する指標を選ぶ | Technical Review |

## 03 暗号技術の使い方

[目次](../handbook/03-cryptography/README.md) · [資料](../references/README.md#part-3) · [演習](../exercises/part-3.md) · [原稿 #35](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/35) · [技術解説 #67](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/67)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [CRYPTO-001 暗号の目的](../handbook/03-cryptography/CRYPTO-001.md) | NET-009 | 可逆性と必要な秘密を比べる | Technical Review |
| [CRYPTO-002 乱数の用途](../handbook/03-cryptography/CRYPTO-002.md) | CRYPTO-001 | 用途に適した乱数源を選ぶ | Technical Review |
| [CRYPTO-003 共通鍵で守る保存データ](../handbook/03-cryptography/CRYPTO-003.md) | CRYPTO-002 | 既存ライブラリの入力条件を確認する | Technical Review |
| [CRYPTO-004 公開鍵と署名](../handbook/03-cryptography/CRYPTO-004.md) | CRYPTO-003 | 誰が何を検証できるか説明する | Technical Review |
| [CRYPTO-005 証明書と信頼の起点](../handbook/03-cryptography/CRYPTO-005.md) | CRYPTO-004 | 接続先の確認条件を列挙する | Technical Review |
| [CRYPTO-006 TLSの保証](../handbook/03-cryptography/CRYPTO-006.md) | CRYPTO-005 | 終端後に残るリスクを示す | Technical Review |
| [CRYPTO-007 パスワードの保存](../handbook/03-cryptography/CRYPTO-007.md) | CRYPTO-006 | 保存方式と更新条件を選ぶ | Technical Review |
| [CRYPTO-008 鍵のライフサイクル](../handbook/03-cryptography/CRYPTO-008.md) | CRYPTO-007 | 移行中の復号権限を設計する | Technical Review |

## 04 主体とアクセス管理

[目次](../handbook/04-identity/README.md) · [資料](../references/README.md#part-4) · [演習](../exercises/part-4.md) · [原稿 #37](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/37) · [技術解説 #69](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/69)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [IAM-001 主体の識別](../handbook/04-identity/IAM-001.md) | CRYPTO-008 | 各判断に必要な証拠を分ける | Technical Review |
| [IAM-002 本人確認と回復](../handbook/04-identity/IAM-002.md) | IAM-001 | 紛失時も含めて確認手段を評価する | Technical Review |
| [IAM-003 ログイン状態](../handbook/04-identity/IAM-003.md) | IAM-002 | 発行から失効までを描く | Technical Review |
| [IAM-004 アクセス方針](../handbook/04-identity/IAM-004.md) | IAM-003 | 同じ規則を役割と関係で表す | Technical Review |
| [IAM-005 委譲と代理](../handbook/04-identity/IAM-005.md) | IAM-004 | 代理処理の権限上限を決める | Technical Review |
| [IAM-006 OAuth 2.0の委譲](../handbook/04-identity/IAM-006.md) | IAM-005 | 許可の対象を図示する | Technical Review |
| [IAM-007 連携ログイン](../handbook/04-identity/IAM-007.md) | IAM-006 | 発行者と受信者の検査を指定する | Technical Review |
| [IAM-008 機械の身元](../handbook/04-identity/IAM-008.md) | IAM-007 | 短期資格と固定秘密の管理を比べる | Technical Review |
| [IAM-009 企業別の権限](../handbook/04-identity/IAM-009.md) | IAM-008 | 越境を拒む権限表を作る | Technical Review |

## 05 ブラウザとWeb

[目次](../handbook/05-web-security/README.md) · [資料](../references/README.md#part-5) · [演習](../exercises/part-5.md) · [原稿 #39](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/39) · [技術解説 #71](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/71)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [WEB-001 オリジンの境界](../handbook/05-web-security/WEB-001.md) | IAM-009 | 送信と応答の読み取りを分ける | Technical Review |
| [WEB-002 ブラウザの保存領域](../handbook/05-web-security/WEB-002.md) | WEB-001 | 機密情報の残る場所を特定する | Technical Review |
| [WEB-003 要求の意図](../handbook/05-web-security/WEB-003.md) | WEB-002 | 更新要求の拒否条件を選ぶ | Technical Review |
| [WEB-004 表示と実行の境界](../handbook/05-web-security/WEB-004.md) | WEB-003 | 安全な表示処理を選ぶ | Technical Review |
| [WEB-005 読み込みと画面の制限](../handbook/05-web-security/WEB-005.md) | WEB-004 | 埋め込みの許可範囲を決める | Technical Review |
| [WEB-006 遷移先の検査](../handbook/05-web-security/WEB-006.md) | WEB-005 | 許可する遷移をテストする | Technical Review |
| [WEB-007 ファイルの受け渡し](../handbook/05-web-security/WEB-007.md) | WEB-006 | 保存時と表示時の対策を対応付ける | Technical Review |

## 06 アプリケーションとAPI

[目次](../handbook/06-api-security/README.md) · [資料](../references/README.md#part-6) · [演習](../exercises/part-6.md) · [原稿 #41](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/41) · [技術解説 #73](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/73)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [API-001 入力契約](../handbook/06-api-security/API-001.md) | WEB-007, OS-007 | 更新可能な項目を限定する | Technical Review |
| [API-002 SQLの命令と値](../handbook/06-api-security/API-002.md) | API-001 | 値が命令に混ざらないテストを書く | Technical Review |
| [API-003 解釈器への受け渡し](../handbook/06-api-security/API-003.md) | API-002 | 解釈箇所を減らす実装を選ぶ | Technical Review |
| [API-004 パスの解決](../handbook/06-api-security/API-004.md) | API-003 | 許可範囲外の参照を拒む条件を書く | Technical Review |
| [API-005 サーバーからの接続](../handbook/06-api-security/API-005.md) | API-004 | 接続先の制約と監視点を決める | Technical Review |
| [API-006 復元処理と実行権限](../handbook/06-api-security/API-006.md) | API-005 | 原因と実行主体の能力を分ける | Technical Review |
| [API-007 認可漏れ](../handbook/06-api-security/API-007.md) | API-006 | 対象と機能の拒否テストを書く | Technical Review |
| [API-008 資源の予算](../handbook/06-api-security/API-008.md) | API-007 | 費用の高い操作に上限を設ける | Technical Review |
| [API-009 二重処理の防止](../handbook/06-api-security/API-009.md) | API-008 | 再送時の不変条件を定める | Technical Review |
| [API-010 呼び出し単位](../handbook/06-api-security/API-010.md) | API-009 | 検査を適用する単位を比べる | Technical Review |
| [API-011 継続接続と通知](../handbook/06-api-security/API-011.md) | API-010 | 再認証と再送処理の要件を分ける | Technical Review |
| [API-012 失敗時の情報](../handbook/06-api-security/API-012.md) | API-011 | 利用者向け情報と内部記録を分ける | Technical Review |

## 07 データとデータベース

[目次](../handbook/07-data-security/README.md) · [資料](../references/README.md#part-7) · [演習](../exercises/part-7.md) · [原稿 #43](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/43) · [技術解説 #75](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/75)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [DATA-001 分類と保持期間](../handbook/07-data-security/DATA-001.md) | API-012 | 収集、複製、削除の台帳を作る | Technical Review |
| [DATA-002 行へのアクセス](../handbook/07-data-security/DATA-002.md) | DATA-001 | 企業別の読み書きを検証する | Technical Review |
| [DATA-003 更新の整合性](../handbook/07-data-security/DATA-003.md) | DATA-002 | 並行更新の期待結果を書く | Technical Review |
| [DATA-004 複製先の保護](../handbook/07-data-security/DATA-004.md) | DATA-003 | 閲覧可能な主体を洗い出す | Technical Review |
| [DATA-005 削除と復元](../handbook/07-data-security/DATA-005.md) | DATA-004 | 削除済みデータの扱いを復元試験に含める | Technical Review |

## 08 クラウド基盤

[目次](../handbook/08-cloud-security/README.md) · [資料](../references/README.md#part-8) · [演習](../exercises/part-8.md) · [原稿 #45](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/45) · [技術解説 #77](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/77)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [CLOUD-001 管理権限の境界](../handbook/08-cloud-security/CLOUD-001.md) | IAM-009, NET-009 | 責任者と変更権限を対応付ける | Technical Review |
| [CLOUD-002 到達性の制御](../handbook/08-cloud-security/CLOUD-002.md) | CLOUD-001 | 許可する送受信を表にする | Technical Review |
| [CLOUD-003 公開経路](../handbook/08-cloud-security/CLOUD-003.md) | CLOUD-002 | 公開範囲と配信元の検査を区別する | Technical Review |
| [CLOUD-004 実行時の秘密](../handbook/08-cloud-security/CLOUD-004.md) | CLOUD-003 | 処理別に秘密の取得権限を絞る | Technical Review |
| [CLOUD-005 構成の差分](../handbook/08-cloud-security/CLOUD-005.md) | CLOUD-004 | 想定外の変更を追跡する | Technical Review |

## 09 コンテナと仮想化

[目次](../handbook/09-container-security/README.md) · [資料](../references/README.md#part-9) · [演習](../exercises/part-9.md) · [原稿 #47](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/47) · [技術解説 #79](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/79)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [CTR-001 イメージから実行まで](../handbook/09-container-security/CTR-001.md) | CLOUD-005, OS-007 | 配布物と実行時の状態を分ける | Technical Review |
| [CTR-002 カーネルの共有](../handbook/09-container-security/CTR-002.md) | CTR-001 | 隔離の限界を説明する | Technical Review |
| [CTR-003 実行権限の制限](../handbook/09-container-security/CTR-003.md) | CTR-002 | 処理に不要な権限を列挙する | Technical Review |
| [CTR-004 Kubernetesの管理権限](../handbook/09-container-security/CTR-004.md) | CTR-003 | 操作可能な資源を特定する | Technical Review |
| [CTR-005 Podの隔離](../handbook/09-container-security/CTR-005.md) | CTR-004 | 実行設定と通信経路をレビューする | Technical Review |

## 10 ソフトウェアの供給網

[目次](../handbook/10-supply-chain/README.md) · [資料](../references/README.md#part-10) · [演習](../exercises/part-10.md) · [原稿 #49](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/49) · [技術解説 #81](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/81)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [SC-001 変更の承認](../handbook/10-supply-chain/SC-001.md) | CTR-005 | 承認者と変更者を分離する | Technical Review |
| [SC-002 依存先の決定](../handbook/10-supply-chain/SC-002.md) | SC-001 | 取得元と固定対象を点検する | Technical Review |
| [SC-003 ビルドの信頼境界](../handbook/10-supply-chain/SC-003.md) | SC-002 | 未審査の入力から秘密を隔離する | Technical Review |
| [SC-004 配備の身元](../handbook/10-supply-chain/SC-004.md) | SC-003 | 短期権限を渡す条件を定める | Technical Review |
| [SC-005 構成の追跡](../handbook/10-supply-chain/SC-005.md) | SC-004 | 影響する版と更新先を絞る | Technical Review |
| [SC-006 検査の選択](../handbook/10-supply-chain/SC-006.md) | SC-005 | 検査で見えない範囲を挙げる | Technical Review |
| [SC-007 成果物の検証](../handbook/10-supply-chain/SC-007.md) | SC-006 | 配備を止める条件を記述する | Technical Review |

## 11 設計と脅威モデリング

[目次](../handbook/11-security-architecture/README.md) · [資料](../references/README.md#part-11) · [演習](../exercises/part-11.md) · [原稿 #51](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/51) · [技術解説 #83](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/83)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [ARCH-001 モデルの範囲](../handbook/11-security-architecture/ARCH-001.md) | SC-007, DATA-005 | 保証が依存する部品を絞る | Technical Review |
| [ARCH-002 脅威の洗い出し](../handbook/11-security-architecture/ARCH-002.md) | ARCH-001 | 前提を添えて脅威を整理する | Technical Review |
| [ARCH-003 要件への変換](../handbook/11-security-architecture/ARCH-003.md) | ARCH-002 | 優先順位と受け入れ条件を決める | Technical Review |
| [ARCH-004 権限検査の設計](../handbook/11-security-architecture/ARCH-004.md) | ARCH-003 | 検査を通らない例外を点検する | Technical Review |
| [ARCH-005 多層防御の設計](../handbook/11-security-architecture/ARCH-005.md) | ARCH-004 | 共通の前提に依存する対策を見分ける | Technical Review |
| [ARCH-006 分散処理の保証](../handbook/11-security-architecture/ARCH-006.md) | ARCH-005 | 古い判断が残る時間を評価する | Technical Review |
| [ARCH-007 形式仕様による検証](../handbook/11-security-architecture/ARCH-007.md) | ARCH-006 | モデルの保証と実装の差を説明する | Technical Review |
| [ARCH-008 設計レビュー](../handbook/11-security-architecture/ARCH-008.md) | ARCH-007 | 再検証できる指摘を書く | Technical Review |

## 12 検知と復旧

[目次](../handbook/12-incident-response/README.md) · [資料](../references/README.md#part-12) · [演習](../exercises/part-12.md) · [原稿 #53](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/53) · [技術解説 #85](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/85)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [IR-001 監査証跡](../handbook/12-incident-response/IR-001.md) | ARCH-008 | 機密値を残さず操作を追跡する | Technical Review |
| [IR-002 監視と通知](../handbook/12-incident-response/IR-002.md) | IR-001 | 通知の根拠と誤検知を説明する | Technical Review |
| [IR-003 初動判断](../handbook/12-incident-response/IR-003.md) | IR-002 | 記録すべき事実を時系列に並べる | Technical Review |
| [IR-004 封じ込めと根絶](../handbook/12-incident-response/IR-004.md) | IR-003 | 業務への影響から対応順を決める | Technical Review |
| [IR-005 復旧の目標](../handbook/12-incident-response/IR-005.md) | IR-004 | 復元点と再開条件を選ぶ | Technical Review |
| [IR-006 事後検証](../handbook/12-incident-response/IR-006.md) | IR-005 | 対策に担当者と試験を割り当てる | Technical Review |

## 13 AIエージェント

[目次](../handbook/13-ai-security/README.md) · [資料](../references/README.md#part-13) · [演習](../exercises/part-13.md) · [原稿 #55](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/55) · [技術解説 #87](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/87)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [AI-001 モデルを信頼する範囲](../handbook/13-ai-security/AI-001.md) | IR-006 | 外部文書と指示の出所を分ける | Technical Review |
| [AI-002 検索と記憶](../handbook/13-ai-security/AI-002.md) | AI-001 | 取得時と保存時の権限を定める | Technical Review |
| [AI-003 ツールの呼び出し](../handbook/13-ai-security/AI-003.md) | AI-002 | 処理を強制する側を特定する | Technical Review |
| [AI-004 代理実行](../handbook/13-ai-security/AI-004.md) | AI-003 | 委譲先の権限上限を示す | Technical Review |
| [AI-005 人による承認](../handbook/13-ai-security/AI-005.md) | AI-004 | 変更時の再承認条件を定義する | Technical Review |
| [AI-006 処理全体の監査](../handbook/13-ai-security/AI-006.md) | AI-005 | 提案、判断、結果を関連付ける | Technical Review |
| [AI-007 生成物の受け入れ](../handbook/13-ai-security/AI-007.md) | AI-006 | 出所とレビューの記録を評価する | Technical Review |

## 14 人と組織

[目次](../handbook/14-organizational-security/README.md) · [資料](../references/README.md#part-14) · [演習](../exercises/part-14.md) · [原稿 #57](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/57) · [技術解説 #89](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/89)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [ORG-001 人への働きかけ](../handbook/14-organizational-security/ORG-001.md) | IR-006 | 別経路で確認する手順を選ぶ | Technical Review |
| [ORG-002 内部者と物理的境界](../handbook/14-organizational-security/ORG-002.md) | ORG-001 | 権限を見直す時点を挙げる | Technical Review |
| [ORG-003 組織の意思決定](../handbook/14-organizational-security/ORG-003.md) | ORG-002 | 承認者と実施者の責務を整理する | Technical Review |
| [ORG-004 脆弱性の受付](../handbook/14-organizational-security/ORG-004.md) | ORG-003 | 報告から修正確認までを設計する | Technical Review |

## 15 事例研究と総合演習

[目次](../handbook/15-synthesis/README.md) · [資料](../references/README.md#part-15) · [演習](../exercises/part-15.md) · [原稿 #59](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/59) · [技術解説 #91](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/pull/91)

| 本文 | 前提 | 何を確認するか | 執筆状態 |
| --- | --- | --- | --- |
| [LAB-001 公開報告の読み解き](../handbook/15-synthesis/LAB-001.md) | AI-007, ORG-004 | 根拠のある教訓と不明点を分ける | Technical Review |
| [LAB-002 請求書サービスの設計審査](../handbook/15-synthesis/LAB-002.md) | LAB-001 | 要件、実装、拒否テストを関連付ける | Technical Review |
| [LAB-003 復旧の机上演習](../handbook/15-synthesis/LAB-003.md) | LAB-002 | 再開の可否を証拠付きで判断する | Technical Review |
