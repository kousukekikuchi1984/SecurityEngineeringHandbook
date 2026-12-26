# 行へのアクセス

<!-- article: DATA-002 -->

企業ごとに表を分けずに、読める行を制限するにはどうしますか。

PostgreSQLの行レベルセキュリティ（RLS）では、表への操作権限に加えて、方針で対象行を制限します。USINGは既存の行、WITH CHECKは追加や変更後の行に関わります。

表の所有者は通常この制限を受けません。試験では本番アプリと同等の実行役を使い、接続を再利用しても前の企業の情報が残らないか確認します。

## 方針を追加すると閲覧範囲が広がる場合

PostgreSQL 17では、同じ操作に適用する許容型の方針は通常ORで結びます。「自社の原本」と「担当する原本」を別々の許容型の方針にすると、片方だけを満たす行まで通ります。

両方を必須にするなら一つの条件でANDを使うか、許容型で認めた行を制限型の方針でさらに絞ります。制限型だけを用意しても行を許可する根拠にはなりません。

試験は自社か他社かと、担当か担当外かを掛け合わせた四通りです。実行役に表の所有者やRLSを迂回する特権を使わず、両方を満たす一通りだけが返るかを確認します。

## 確認問題

読み取りを拒否できれば他社への行の移動も防げますか。

### 解答と根拠

変更前に見える行と変更後に許す行の条件を分けます。企業の書き換えが拒否され、保存内容が元のままかを確認します。

## 関連資料

前提記事　[DATA-001 分類と保持期間](../../handbook/07-data-security/DATA-001.md)

出典　[PostgreSQL 17 5.9](https://www.postgresql.org/docs/17/ddl-rowsecurity.html)、[OWASP Multi-Tenant Security](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-7)に確認日を記載しています。

---

[DATA-001](DATA-001.md) · [章の目次](README.md) · [次へ　更新の整合性](DATA-003.md) · [全体目次](../../CURRICULUM.md)
