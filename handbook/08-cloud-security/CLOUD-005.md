# 構成の差分

<!-- article: CLOUD-005 -->

本番の通信設定が設計図より広くなっています。いつ誰が変えたのでしょうか。

構成をコードで管理する方式（Infrastructure as Code）では、宣言した状態と実際の差を構成のずれ（drift）として調べます。検出対象外の資源や属性もあるため、差分なしという結果には範囲を添えます。

監査記録から変更主体、時刻、操作対象を確認します。緊急対応の一時変更なら復元予定を調べ、必要性を確認せずに上書きしないようにします。

## 期待値と現在値のどちらを直すか

緊急対応で一時的に許した通信が、宣言ファイルに書かれていないとします。現在値を自動で取り込めば一時対応が恒久化し、宣言をすぐ適用すれば復旧作業を止めるかもしれません。

変更記録から目的と期限を確認し、継続が必要なら通常のレビューを経て宣言へ反映します。不要なら例外を解除します。いずれも正当な業務通信が通り、不要な経路が閉じるところまで試験します。

## 確認問題

変更履歴だけで現在の到達性が分かりますか。

### 解答と根拠

その後の変更や経路も関係します。現在の設定と想定した通信試験の結果を突き合わせます。

## 関連資料

前提記事　[CLOUD-004 実行時の秘密](../../handbook/08-cloud-security/CLOUD-004.md)

出典　[CloudFormation Drift](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)、[AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)

業務例は[構成C](../../architectures/C.md)を基にした仮定です。[資料台帳](../../references/README.md#part-8)に確認日を記載しています。

---

[CLOUD-004](CLOUD-004.md) · [章の目次](README.md) · [章末演習](../../exercises/part-8.md) · [全体目次](../../CURRICULUM.md)
