# 共通鍵で守る通信

<!-- article: CRYPTO-003 -->

暗号化した原本が別の企業の保存場所に移された場合も検出したいとします。

メッセージ認証コード（MAC）は共通の秘密を持つ側で内容を検証する仕組みです。関連データ付き認証暗号（AEAD）は本文を隠し、本文と追加の情報を一緒に検証できます。

企業番号を関連データにする場合、読み出す側が期待する企業番号を独立に決めます。認証に失敗したらライブラリのエラーを処理し、本文を表示しません。

## 確認問題

関連データに入れた企業番号も隠れますか。

### 解答と根拠

関連データ自体は暗号化の対象外です。外部に見せられない値は置き場所を見直します。

## 関連資料

前提記事　[CRYPTO-002 乱数の用途](../../handbook/03-cryptography/CRYPTO-002.md)

出典　[RFC 5116](https://www.rfc-editor.org/rfc/rfc5116)、[OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-3)に確認日を記載しています。

---

[CRYPTO-002](CRYPTO-002.md) · [章の目次](README.md) · [次へ　公開鍵と署名](CRYPTO-004.md) · [全体目次](../../CURRICULUM.md)
