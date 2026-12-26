# 公開鍵と署名

<!-- article: CRYPTO-004 -->

取引先が手元で文書の署名を確かめるとき、署名用の秘密まで渡す必要はあるでしょうか。

公開鍵暗号では対になる鍵に異なる役割を持たせます。デジタル署名（digital signature）なら秘密鍵で署名し、公開鍵で検証します。検証者が署名用の秘密を共有する必要はありません。

鍵交換（key exchange）の目的は、通信を保護するための秘密を確立することです。誰と交換したかを確かめるため、通信手順の中で署名などによる認証も組み合わせます。

## 確認問題

署名の検証で、支払いの決裁権まで分かりますか。

### 解答と根拠

鍵と署名の関係だけでは役職は決まりません。鍵の持ち主と業務上の権限も確認します。

## 関連資料

前提記事　[CRYPTO-003 共通鍵で守る通信](../../handbook/03-cryptography/CRYPTO-003.md)

出典　[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446)、[OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-3)に確認日を記載しています。

---

[CRYPTO-003](CRYPTO-003.md) · [章の目次](README.md) · [次へ　証明書と信頼の起点](CRYPTO-005.md) · [全体目次](../../CURRICULUM.md)
