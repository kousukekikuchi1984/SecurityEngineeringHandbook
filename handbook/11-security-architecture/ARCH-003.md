# 要件への変換

<!-- article: ARCH-003 -->

「誤送信に気を付ける」という指摘を、試験できる要件に直します。

まず誤送信の条件と影響を書きます。同じ番号を複数企業が使うなら、番号だけの照会は企業を取り違える原因になります。実際の件数が不明なら推定と確認済みの事実を分けます。

送信するなら原本の企業、通知予約の企業、登録先の企業が一致する、という不変条件を置きます。不一致時の送信件数がゼロで、正しい組では一件になることを受け入れ条件にします。

## 確認問題

発生頻度を測れないと修正の順番は決められませんか。

### 解答と根拠

影響する情報、到達可能な経路、既存の防御から暫定順位を付けられます。判断が変わる条件と再評価日を残します。

## 関連資料

前提記事　[ARCH-002 脅威の洗い出し](../../handbook/11-security-architecture/ARCH-002.md)

出典　[NIST SP 800-30 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf)、[NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-11)に確認日を記載しています。

---

[ARCH-002](ARCH-002.md) · [章の目次](README.md) · [次へ　権限検査の設計](ARCH-004.md) · [全体目次](../../CURRICULUM.md)
