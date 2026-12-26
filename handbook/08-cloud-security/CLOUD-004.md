# 実行時の秘密

<!-- article: CLOUD-004 -->

短時間だけ動く通知関数に、本番環境のすべての秘密を渡す必要はありません。

インスタンスメタデータは実行環境に関する情報を提供します。AWSのEC2では設定に応じて役割の短期資格も扱います。サーバーレスの処理では各サービスの実行用の身元を確認します。

通知専用の身元には送信に必要な秘密だけを取得させます。取得記録には対象と結果を残し、秘密の値を例外文や監視画面に含めません。

## 資格の期限と既存接続の寿命

短期の資格で接続情報を取得し、その情報でデータベース接続を作る場合、資格と接続の有効期間は別々に決まります。取得用の資格が期限切れになっても、作成済みの接続をどう扱うかは接続先の仕様次第です。

失効試験を新たな秘密の取得、新規接続、接続プールからの再利用に分けます。業務側の接続をすべて閉じる場合は、復旧時に再接続が集中しないよう段階的な再開を計画します。

## 確認問題

資格の期限を短くしても取得権限が広い場合、何が残りますか。

### 解答と根拠

処理が動く間は新たな資格で不要な秘密も取得し得ます。対象を絞って拒否例を試します。

## 関連資料

前提記事　[CLOUD-003 公開経路](../../handbook/08-cloud-security/CLOUD-003.md)

出典　[EC2 IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)、[OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)

業務例は[構成C](../../architectures/C.md)を基にした仮定です。[資料台帳](../../references/README.md#part-8)に確認日を記載しています。

---

[CLOUD-003](CLOUD-003.md) · [章の目次](README.md) · [次へ　構成の差分](CLOUD-005.md) · [全体目次](../../CURRICULUM.md)
