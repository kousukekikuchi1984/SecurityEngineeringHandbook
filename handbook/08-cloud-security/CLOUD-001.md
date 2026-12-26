# 管理権限の境界

<!-- article: CLOUD-001 -->

管理サービスを選ぶと、請求書の閲覧権限は誰が設定するのでしょうか。

責任共有モデル（shared responsibility model）は、提供者と利用者の担当範囲を整理します。例えば機器の保守を提供者が行っていても、自社のどの処理に原本を開かせるかは利用側が決めます。

権限管理（IAM）では開発担当、配備担当、実行処理の身元を分けます。本番への変更を誰が許し、誰が記録を確認できるかを別の欄に書きます。

## 確認問題

開発環境に本番の複製を置くと何が変わりますか。

### 解答と根拠

本番に触れない開発者にも原本が届き得ます。合成データを使い、本番資格も共有しない設計を選びます。

## 関連資料

前提記事　[IAM-009 企業別の権限](../../handbook/04-identity/IAM-009.md)、[NET-009 通信量と可用性](../../handbook/02-networking/NET-009.md)

出典　[AWS Shared Responsibility](https://aws.amazon.com/compliance/shared-responsibility-model/)、[AWS IAM Best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

業務例は[構成C](../../architectures/C.md)を基にした仮定です。[資料台帳](../../references/README.md#part-8)に確認日を記載しています。

---

[章の目次](README.md) · [次へ　到達性の制御](CLOUD-002.md) · [全体目次](../../CURRICULUM.md)
