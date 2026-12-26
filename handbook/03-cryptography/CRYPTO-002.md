# 乱数の用途

<!-- article: CRYPTO-002 -->

請求書の通し番号と、秘密の引き換え券に同じ採番方式を使えるでしょうか。

番号が重ならない性質と、次の値を予測しにくい性質は別です。エントロピー（entropy）は不確実さを表す量です。秘密の値にはOSや標準ライブラリが提供する暗号用途の乱数源を使います。

一方、暗号化のたびに使う値（nonce）には、方式によって同じ鍵の下で重複させない条件があります。既存ライブラリの契約を確認し、再起動や複数台での発行も考慮します。

## 確認問題

連番が一意なら、単独で閲覧を許す秘密にできますか。

### 解答と根拠

前後の値を予想できるので適しません。閲覧権限の確認と、引き換えに必要な秘密の管理を設計します。

## 関連資料

前提記事　[CRYPTO-001 暗号の目的](../../handbook/03-cryptography/CRYPTO-001.md)

出典　[OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)、[RFC 5116](https://www.rfc-editor.org/rfc/rfc5116)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-3)に確認日を記載しています。

---

[CRYPTO-001](CRYPTO-001.md) · [章の目次](README.md) · [次へ　共通鍵で守る通信](CRYPTO-003.md) · [全体目次](../../CURRICULUM.md)
