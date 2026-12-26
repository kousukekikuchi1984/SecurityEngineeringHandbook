# 鍵のライフサイクル

<!-- article: CRYPTO-008 -->

鍵の更新日の翌日に、昨年の原本を復元できなくなりました。

鍵管理サービス（KMS）は鍵の利用権限や世代を管理します。ハードウェアセキュリティモジュール（HSM）は機器内で鍵を保護し、暗号処理を担います。使える操作や保護範囲は製品と設定に依存します。

鍵の切り替え（rotation）では、新規の暗号化を新世代に移し、過去の原本が参照する世代を記録します。旧鍵の廃棄は過去のバックアップの復元可否にも影響します。

## 確認問題

旧鍵を使う新規書き込みがゼロになれば廃棄できますか。

### 解答と根拠

読む必要が残る原本や保管中の複製を調べます。移行後の復元試験と保持方針を基に判断します。

## 参考資料

[OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)、[OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[照合記録](../../references/README.md)に確認日を記載しています。

---

[CRYPTO-007](CRYPTO-007.md) · [章の目次](README.md) · [章末演習](../../exercises/part-3.md) · [全体目次](../../CURRICULUM.md)
