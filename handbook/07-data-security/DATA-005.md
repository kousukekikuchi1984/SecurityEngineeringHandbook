# 削除と復元

<!-- article: DATA-005 -->

昨日削除した原本が、先週のバックアップから復元した後に再び表示されました。

バックアップ（backup）はある時点の状態を残します。復元（restore）でその時点へ戻すと、後から行った削除や権限の取り消しも戻る可能性があります。

隔離先で復元し、復元点より後の削除記録と権限変更を照合します。必要な処理を反映してから検索索引を作り直し、公開前に閲覧試験を行います。

## 確認問題

削除記録も同じ時点に巻き戻ったら、何が判断できませんか。

### 解答と根拠

どの原本を再び除くべきか分かりません。復元対象とは別に必要最小限の変更記録を保全する案を検討します。

## 参考資料

[PostgreSQL 17 Backup](https://www.postgresql.org/docs/17/backup.html)、[NIST SP 800-34 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[照合記録](../../references/README.md)に確認日を記載しています。

---

[DATA-004](DATA-004.md) · [章の目次](README.md) · [章末演習](../../exercises/part-7.md) · [全体目次](../../CURRICULUM.md)
