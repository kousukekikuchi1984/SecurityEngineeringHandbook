# 基礎の到達度を確かめる

Webアプリを作った経験がある人を対象に、設計や運用の判断を自力で説明できるか調べます。初めてなら表の右端の問いに先に答え、迷った行の記事を開いてください。

## 採点方法

一行につき右欄の課題だけを評価しました。0は該当教材を特定できず、1は用語の紹介、2は判断基準と具体例、3は解答付きの問いで判断を試せる段階、4は手元で実行して正誤を確かめられる段階です。例えば他社の請求書の読み取り拒否は4でも、あらゆる認可処理の検証が済んだとは言えません。

WebとAPIの二つのリストは各10分類をすべて取り上げました。分類ごとに代表例を一つ選んでいるため、全要件への適合率は算出しません。ほかの資料は下表の範囲で照合しました。点数は加筆後の執筆者評価です。

## Webアプリのリスク

[OWASP Top 10 2025](https://owasp.org/Top10/2025/) の分類番号を使います。

| 分類 | 記事 | 深さ | 自分で確かめること |
| --- | --- | --- | --- |
| A01 アクセス制御 | [API-007](../handbook/06-api-security/API-007.md) | 4 | 同じ番号が他社にしかない場合に金額を返さないか |
| A02 設定の誤り | [CLOUD-005](../handbook/08-cloud-security/CLOUD-005.md) | 3 | 緊急変更と未承認の差分をどう見分けるか |
| A03 供給網 | [SC-005](../handbook/10-supply-chain/SC-005.md) | 3 | 未照合の台数を修正済みに含めていないか |
| A04 暗号の利用 | [CRYPTO-003](../handbook/03-cryptography/CRYPTO-003.md) | 3 | 保存した暗号文を別の原本へ移したときに気付けるか |
| A05 インジェクション | [API-002](../handbook/06-api-security/API-002.md) | 3 | SQLの値と列名の違いを説明できるか |
| A06 設計の欠陥 | [ARCH-007](../handbook/11-security-architecture/ARCH-007.md) | 4 | 取消後も通知できる規則の反例を再現できるか |
| A07 認証 | [IAM-003](../handbook/04-identity/IAM-003.md) | 3 | 失効が別の端末で有効になるまでの時間を説明できるか |
| A08 完全性 | [SC-007](../handbook/10-supply-chain/SC-007.md) | 3 | 承認した成果物と配備対象を何で照合するか |
| A09 ログと通知 | [IR-002](../handbook/12-incident-response/IR-002.md) | 3 | 件数の急増を判断するために何を突き合わせるか |
| A10 例外処理 | [FUND-008](../handbook/00-fundamentals/FUND-008.md) | 3 | 権限を確認できない間、何を止めるか |

## APIのリスク

[OWASP API Security Top 10 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) では、同じ認可でも対象、項目、機能を分けます。

| 分類 | 記事 | 深さ | 自分で確かめること |
| --- | --- | --- | --- |
| API1 対象別の認可 | [API-007](../handbook/06-api-security/API-007.md) | 4 | 同じ番号の原本を企業別に読み分けられるか |
| API2 認証 | [IAM-003](../handbook/04-identity/IAM-003.md) | 2 | 署名に加えて発行者と宛先を確認する理由は何か |
| API3 項目別の認可 | [API-010](../handbook/06-api-security/API-010.md) | 3 | 原本を読めても連絡先を伏せるのはどんな場合か |
| API4 資源の消費 | [API-008](../handbook/06-api-security/API-008.md) | 3 | 集計と単票に同じ予算を割り当ててよいか |
| API5 機能別の認可 | [API-007](../handbook/06-api-security/API-007.md) | 4 | 閲覧担当に承認操作を許す規則になっていないか |
| API6 業務機能の過剰利用 | [API-008](../handbook/06-api-security/API-008.md) | 3 | 複数の担当者による同じ督促をどう制限するか |
| API7 サーバーからの接続 | [API-005](../handbook/06-api-security/API-005.md) | 3 | 接続先を決める値は誰が管理するか |
| API8 設定の誤り | [CLOUD-003](../handbook/08-cloud-security/CLOUD-003.md) | 2 | 公開経路から内部の入口に直接届かないか |
| API9 棚卸し | [API-001](../handbook/06-api-security/API-001.md) | 3 | 旧版の停止をどの記録で確かめるか |
| API10 外部応答の利用 | [API-005](../handbook/06-api-security/API-005.md) | 3 | 正規の相手から届いた別の要求への回答をどう扱うか |

## 開発と運用を横断する問い

| 資料と照合範囲 | 記事 | 深さ | 自分で確かめること |
| --- | --- | --- | --- |
| [ASVS 5.0.0](https://owasp.org/www-project-application-security-verification-standard/) V2.3 業務処理 | [API-007](../handbook/06-api-security/API-007.md) | 3 | 同時申請でも月の累計額に応じた承認を求められるか |
| [NIST CSF 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) ID.RA-05 | [ORG-003](../handbook/14-organizational-security/ORG-003.md) | 3 | どの仮定で対策費と損失の比較が逆転するか |
| [SSDF 1.1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf) RV.2 | [SC-005](../handbook/10-supply-chain/SC-005.md) | 3 | 修正対象の優先順位と延期条件を説明できるか |
| [CIS Controls](https://www.cisecurity.org/controls/cis-controls-list) 3・7・11 | [DATA-001](../handbook/07-data-security/DATA-001.md)、[SC-005](../handbook/10-supply-chain/SC-005.md)、[IR-005](../handbook/12-incident-response/IR-005.md) | 3 | 配布範囲、修正期限、復旧目標をそれぞれ決められるか |
| CIS Controls 10 | [IR-002](../handbook/12-incident-response/IR-002.md) | 1 | 端末保護製品の説明から、その導入漏れの検証まで進めるか |
| [ATT&CK T1078](https://attack.mitre.org/techniques/T1078/) | [IAM-003](../handbook/04-identity/IAM-003.md)、[IR-002](../handbook/12-incident-response/IR-002.md) | 2 | 正規アカウントの異常利用を判断するために何を観測するか |
| [CWE 862](https://cwe.mitre.org/data/definitions/862.html) | [API-007](../handbook/06-api-security/API-007.md) | 4 | 失効後の読み取りを拒めるか |
| [CWE 841](https://cwe.mitre.org/data/definitions/841.html) | [ARCH-007](../handbook/11-security-architecture/ARCH-007.md) | 4 | 状態遷移を無視した通知を検出できるか |
| [SaltzerとSchroederの八原則](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html) | [FUND-008](../handbook/00-fundamentals/FUND-008.md) | 2 | 緊急閲覧の設計に八つの問いを当てはめられるか |

## 演習　監視画面の分母を確かめる

上の表は各記事だけを読んだ場合の評価です。ここでは二つの弱点を組み合わせて試します。以下の記録はすべて架空です。

- 端末台帳には稼働中の端末が100台ある。保護製品の画面では、直近24時間に報告した90台すべてが正常だった。
- 90台のうち2台は退役済みで、残り88台の識別子は稼働台帳と一致した。重複はない。
- いつもの担当者のアカウントで、月末集計と同じ件数の出力があった。端末の識別子は未報告の一台を指し、宛先は登録外だった。

稼働中の何台について正常との報告を確認できましたか。報告のない端末をすべて感染扱いにしてよいでしょうか。どの処理から調べますか。

**解答例**　台帳を基準にすると88台です。残り12台は未確認で、通信障害、未導入、停止などを切り分けます。まず登録外への出力を保留できるか調べ、認証記録と出力記録を保全します。事前の申請、宛先、端末の割り当てを照合し、本人には独立した連絡経路で確認します。件数が通常どおりでも、宛先まで正当とは限りません。

**採点**　分母を100台とする、退役分を除く、未確認と感染を分ける、宛先と申請を照合する。各1点です。

## 次に自力で試すこと

この表で4とした行の実行例は、認可と状態遷移の二種類です。第06章と第11章から試せます。

第01章の[Lab 01](../exercises/part-1.md)では、別プロセスで動かすだけでは原本を守れない理由を確かめます。次の課題は、上の演習を自動化し、端末台帳と保護状況の不一致や、失効したアカウントの利用を検出することです。どちらも「記録がない」ことを「問題がない」と扱っていないか確かめます。

[防御策から探す](controls.md) · [資料台帳](../references/README.md) · [全体目次](../CURRICULUM.md)
