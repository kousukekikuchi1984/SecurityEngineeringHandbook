# 暗号の目的

<!-- article: CRYPTO-001 -->

取引先名を読みにくい文字列に変えると、秘密を守れるでしょうか。

符号化（encoding）は受け渡しに適した表現に変えます。Base64の規則が分かれば誰でも戻せます。暗号化（encryption）は鍵のない相手に内容を知られないようにします。

ハッシュ関数（hash function）は内容から一定長の値を計算します。原本と信頼できる照合値があれば変更の確認に使えますが、照合値も同時に差し替えられる環境では出所を確かめられません。

## 確認問題

後日元に戻して表示する金額をハッシュ値だけで保存できますか。

### 解答と根拠

表示に必要な値が戻せません。保存の必要性を確かめたうえで、復号できる権限を絞ります。

## 関連資料

前提記事　[NET-009 通信量と可用性](../../handbook/02-networking/NET-009.md)

出典　[OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-3)に確認日を記載しています。

---

[章の目次](README.md) · [次へ　乱数の用途](CRYPTO-002.md) · [全体目次](../../CURRICULUM.md)
