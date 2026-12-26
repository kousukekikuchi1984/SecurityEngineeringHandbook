# 鍵のライフサイクル

<!-- article: CRYPTO-008 -->

鍵の更新日の翌日に、昨年の原本を復元できなくなりました。

鍵管理サービス（KMS）は鍵の利用権限や世代を管理します。ハードウェアセキュリティモジュール（HSM）は機器内で鍵を保護し、暗号処理を担います。使える操作や保護範囲は製品と設定に依存します。

鍵の切り替え（rotation）では、新規の暗号化を新世代に移し、過去の原本が参照する世代を記録します。旧鍵の廃棄は過去のバックアップの復元可否にも影響します。

## 更新後も残る読み取りの依存関係

矢印は保存した原本を読むために必要な鍵の世代を示します。

```mermaid
flowchart TD
    A[過去の原本] -->|復号に必要| K1[旧世代]
    B[保管した複製] -->|復号に必要| K1
    C[更新後の原本] -->|復号に必要| K2[新世代]
```

旧世代の参照が残るのは二か所です。稼働中の原本を移行した後も、復旧用の複製が古い鍵に依存する期間があります。

## 確認問題

旧鍵を使う新規書き込みがゼロになれば廃棄できますか。

### 解答と根拠

読む必要が残る原本や保管中の複製を調べます。移行後の復元試験と保持方針を基に判断します。

## 関連資料

前提記事　[CRYPTO-007 パスワードの保存](../../handbook/03-cryptography/CRYPTO-007.md)

出典　[OWASP Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)、[OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-3)に確認日を記載しています。

---

[CRYPTO-007](CRYPTO-007.md) · [章の目次](README.md) · [章末演習](../../exercises/part-3.md) · [全体目次](../../CURRICULUM.md)
