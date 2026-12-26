# 分散処理の保証

<!-- article: ARCH-006 -->

権限を取り消してから、すべての拠点で拒否されるまで何分かかりますか。

複数の処理が許可の写しを持つ場合、変更の通知が遅れたり、一部の拠点だけ更新できなかったりします。通知が届かなかったときの失効期限を確認します。

この例では許可の寿命を取得から5分とし、期限切れ後は再確認できなければ拒否します。取得直後の取り消しなら約5分残ります。古い写しを再取得できる場合、この上限は崩れます。

## 確認問題

取り消しを即時に反映する要件と両立しますか。

### 解答と根拠

古い許可だけでは両立しません。確定時に最新の権限を確認し、確認不能時に処理が止まる負担も記録します。

## 関連資料

前提記事　[ARCH-005 多層防御の設計](../../handbook/11-security-architecture/ARCH-005.md)

出典　[OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)、[NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-11)に確認日を記載しています。

---

[ARCH-005](ARCH-005.md) · [章の目次](README.md) · [次へ　形式仕様による検証](ARCH-007.md) · [全体目次](../../CURRICULUM.md)
