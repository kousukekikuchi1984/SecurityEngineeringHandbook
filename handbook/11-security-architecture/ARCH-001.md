# モデルの範囲

<!-- article: ARCH-001 -->

甲社の原本が乙社の画面に出ないことを、どの部品が支えていますか。

データフロー図（DFD）には入力元、処理、保存先、移動する情報を置きます。信頼の前提が変わる箇所に線を引き、各地点で所属を誰が決めるかを記します。

信頼基盤（TCB）を考えるときは、要求する性質を支える仕組みを選びます。所属を発行する側、原本を絞る処理、表示内容を変更できる中継点が誤ると、どの条件が崩れるかを調べます。

## 確認問題

通知をモデルから外せますか。

### 解答と根拠

通知に本文や取得できる参照が含まれるなら経路に入ります。除外するなら渡さない情報とその根拠を記録します。

## 関連資料

前提記事　[SC-007 成果物の検証](../../handbook/10-supply-chain/SC-007.md)、[DATA-005 削除と復元](../../handbook/07-data-security/DATA-005.md)

出典　[OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)、[NIST Glossary TCB](https://csrc.nist.gov/glossary/term/trusted_computing_base)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-11)に確認日を記載しています。

---

[章の目次](README.md) · [次へ　脅威の洗い出し](ARCH-002.md) · [全体目次](../../CURRICULUM.md)
