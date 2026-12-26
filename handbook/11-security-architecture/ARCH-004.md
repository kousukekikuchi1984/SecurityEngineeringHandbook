# 権限検査の設計

<!-- article: ARCH-004 -->

画面では承認を拒否したのに、一括処理を通すと成立しました。

完全仲介（complete mediation）は保護対象へのアクセスごとに権限を検査する考え方です。参照モニター（reference monitor）は、検査を通らない経路がなく、検査機構自体が保護され、妥当性を確かめられる設計を求めます。

画面、定期処理、再送の各経路から確定操作に至る線を描きます。代理処理も必要最小限の権限に絞り、登録者と承認者の分離を保存直前にも確認します。

## 一括操作の部分成功を定義する

三件中二件だけ承認権限がある場合を考えます。全件一括を契約にするなら、対象を確定して一つのトランザクションで各行を検査し、一件でも不許可なら更新をすべて取り消します。通知も確定前には出しません。

部分成功を許す契約なら、許可した二件とその通知だけを確定します。再試行で成功分を重複処理しないよう、各項目の処理番号を保存します。どちらの契約でも画面と夜間処理で同じ判定を使います。

## 確認問題

共通の検査関数を作れば完了ですか。

### 解答と根拠

検査を呼ばずに保存できる処理が残れば保証は崩れます。保存権限のある主体から経路を逆にたどります。

## 関連資料

前提記事　[ARCH-003 要件への変換](../../handbook/11-security-architecture/ARCH-003.md)

出典　[NIST Glossary Reference Monitor](https://csrc.nist.gov/glossary/term/reference_monitor)、[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)、[NIST SP 800-53 Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-11)に確認日を記載しています。

---

[ARCH-003](ARCH-003.md) · [章の目次](README.md) · [次へ　多層防御の設計](ARCH-005.md) · [全体目次](../../CURRICULUM.md)
