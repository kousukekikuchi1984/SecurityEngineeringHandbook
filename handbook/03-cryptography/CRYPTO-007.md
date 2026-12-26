# パスワードの保存

<!-- article: CRYPTO-007 -->

ログイン時に一致を確かめるだけなら、パスワードを復元できる形で残す必要はありません。

パスワード用の鍵導出関数（KDF）は、入力と利用者ごとのソルト（salt）、処理コストなどから照合用の値を作ります。ソルトは照合に必要な設定と一緒に保存できます。

既存ライブラリのパスワード検証機能を使い、方式と設定を記録します。コストを上げると正規のログインにも資源が要るため、同時利用時の応答時間を測ります。

## 確認問題

保存設定を更新するために全員の入力を保管しますか。

### 解答と根拠

平文を残す必要はありません。旧設定で本人確認できたログイン時に、新設定で保存し直す運用が考えられます。

## 関連資料

前提記事　[CRYPTO-006 TLSの保証](../../handbook/03-cryptography/CRYPTO-006.md)

出典　[OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-3)に確認日を記載しています。

---

[CRYPTO-006](CRYPTO-006.md) · [章の目次](README.md) · [次へ　鍵のライフサイクル](CRYPTO-008.md) · [全体目次](../../CURRICULUM.md)
