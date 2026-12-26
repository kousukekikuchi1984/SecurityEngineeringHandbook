# 設計レビュー

<!-- article: ARCH-008 -->

レビューの指摘を、修正担当者が再現できる形にします。

設計レビューでは対象の版、守りたい条件、想定する状況、観測した差を結び付けます。例えば「予約時の許可だけで通知している」と書いたら、予約後に失効した例と期待する保留を示します。

修正の担当者、再試験で見る記録、残るリスクの判断者を決めます。資料で確認した事実と、まだ実行していない試験の予定は別の欄に残します。

## 確認問題

条件付きで受け入れる場合に何を記録しますか。

### 解答と根拠

影響範囲、暫定対策、期限、再確認者を残します。条件が満たされなければ判断を見直します。

## 関連資料

前提記事　[ARCH-007 形式仕様による検証](../../handbook/11-security-architecture/ARCH-007.md)

出典　[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)、[OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-11)に確認日を記載しています。

---

[ARCH-007](ARCH-007.md) · [章の目次](README.md) · [章末演習](../../exercises/part-11.md) · [全体目次](../../CURRICULUM.md)
