# 複製先の保護

<!-- article: DATA-004 -->

保存先にも通信路にも暗号化を適用しました。分析担当者には金額がそのまま見えています。

保存時の暗号化は媒体に残る内容を、転送時の暗号化は通信区間を保護します。正規の復号処理を通った後の出力は、別の閲覧規則で制限します。

集計に必要な粒度を決め、取引先名を伏せるマスキングや金額帯への集約を行います。一件しかない集計や他の表との突き合わせで個別の取引を推測できる場合があります。

## 集計値を組み合わせるときの注意

取引先名を伏せた月間合計が30万円で、特定の一社を除いた合計が23万円なら、その一社の金額は差額の7万円と分かります。表示する一行ずつの確認では、複数の集計を並べた影響を見落とします。

集計できる区分、対象件数の下限、絞り込みの組み合わせを検討します。小さい区分を非表示にするだけで十分か、合計や別の出力から同じ数値が推測できないかも確認します。

## 確認問題

一覧の表示だけを伏せたとき、どの出力を調べますか。

### 解答と根拠

表のダウンロードやログ、集計の詳細表示を同じ利用者で確認します。画面以外にも複製が生まれるためです。

## 関連資料

前提記事　[DATA-003 更新の整合性](../../handbook/07-data-security/DATA-003.md)

出典　[OWASP Cryptographic Storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)、[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446)、[OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

業務例は[構成B](../../architectures/B.md)を基にした仮定です。[資料台帳](../../references/README.md#part-7)に確認日を記載しています。

---

[DATA-003](DATA-003.md) · [章の目次](README.md) · [次へ　削除と復元](DATA-005.md) · [全体目次](../../CURRICULUM.md)
