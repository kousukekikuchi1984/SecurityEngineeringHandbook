# 更新の整合性

<!-- article: DATA-003 -->

二人が同じ請求書をほぼ同時に承認しました。両方の画面には申請中と出ています。

トランザクション（transaction）は一連の変更をまとめて確定または取り消す単位です。分離レベル（isolation level）によって他の処理の変更が見える時点は異なります。

PostgreSQLのRead Committedでは同じ取引内でも文ごとに見える状態が変わり得ます。更新条件に申請中を含め、更新できた一件だけが通知予約を同じ取引に記録します。

## 確認問題

一方の更新件数がゼロなら、通知だけ発行してよいですか。

### 解答と根拠

今回の処理で承認が成立した証拠がありません。既存結果を確認し、余分な予約を作らないようにします。

## 関連資料

前提記事　[DATA-002 行へのアクセス](../../handbook/07-data-security/DATA-002.md)

出典　[PostgreSQL 17 13.2](https://www.postgresql.org/docs/17/transaction-iso.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-7)に確認日を記載しています。

---

[DATA-002](DATA-002.md) · [章の目次](README.md) · [次へ　複製先の保護](DATA-004.md) · [全体目次](../../CURRICULUM.md)
