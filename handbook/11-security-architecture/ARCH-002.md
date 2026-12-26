# 脅威の洗い出し

<!-- article: ARCH-002 -->

承認ボタンを追加する変更で、なりすまし以外に何を検討しますか。

STRIDEは、なりすまし、改ざん、否認、情報漏えい、サービス拒否、権限昇格という六つの観点で脅威を整理します。各経路に当てはめ、対象と前提を添えます。

悪用事例では「登録者本人の承認が通る」といった望ましくない結果を書きます。攻撃木（attack tree）を読むときは、上位の結果に全条件が必要か、どれか一つで足りるかを見分け、防御の届く範囲を考えます。

## 確認問題

監査記録に担当者が残っていない問題は何に関わりますか。

### 解答と根拠

誰が確定したかを後から確かめにくく、否認への備えが弱まります。署名や権限とは別に記録の完全性も調べます。

## 関連資料

前提記事　[ARCH-001 モデルの範囲](../../handbook/11-security-architecture/ARCH-001.md)

出典　[Microsoft STRIDE](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats)、[Schneier Attack Trees 1999](https://www.schneier.com/academic/archives/1999/12/attack_trees.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-11)に確認日を記載しています。

---

[ARCH-001](ARCH-001.md) · [章の目次](README.md) · [次へ　要件への変換](ARCH-003.md) · [全体目次](../../CURRICULUM.md)
