# 公開経路

<!-- article: CLOUD-003 -->

公開用の説明画像と非公開の添付を同じ仕組みで配るとき、何を分けますか。

コンテンツ配信網（CDN）は配信元に代わって応答を返せます。ウェブアプリケーションファイアウォール（WAF）で入口の要求を検査しても、オブジェクト保存先に別の公開経路があれば、その検査は通りません。

公開素材を専用の領域へ分け、添付の配信元に接続できる主体を絞ります。利用者の認可と、配信サービスが保存先を読む許可は別々に設計します。

## 確認問題

配信元を限定しただけで企業間の分離を保証できますか。

### 解答と根拠

同じ配信サービスが両社を扱う場合、閲覧資格の確認と応答の再利用条件も必要です。

## 関連資料

前提記事　[CLOUD-002 到達性の制御](../../handbook/08-cloud-security/CLOUD-002.md)

出典　[CloudFront OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)、[RFC 9111](https://www.rfc-editor.org/rfc/rfc9111)

業務例は[構成C](../../architectures/C.md)を基にした仮定です。[資料台帳](../../references/README.md#part-8)に確認日を記載しています。

---

[CLOUD-002](CLOUD-002.md) · [章の目次](README.md) · [次へ　実行時の秘密](CLOUD-004.md) · [全体目次](../../CURRICULUM.md)
