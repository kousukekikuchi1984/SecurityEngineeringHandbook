# 資料台帳

確認日は日本時間。以下は編集時の参照資料です。記事別の照合結果は下に記録します。

| 資料 | 版 | 確認日 | 照合した範囲 |
| --- | --- | --- | --- |
| [GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) | オンライン版 | 2026-12-26 | Mermaidの記法。実画面は未確認 |
| [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | オンライン版 | 2026-12-26 | 権限を要求ごとに確認する推奨。構成A、Bの設計に使用 |
| [NIST Incident Response Recommendations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) | SP 800-61 Rev. 3 | 2026-12-26 | 第12章の範囲を検討するため概要を参照 |

追加時には記事ID、主張、発行元、URLと節番号、版、確認日、確認者、状態（未確認・照合済み・再確認が必要）を記します。更新された資料は差分を確認し、影響する記事を再レビューに戻します。

## FUND-001 資産と保護の目的

2026-12-26に執筆担当のCodexが以下を照合しました。独立レビューは未了です。

| 主張 | 発行元・資料・該当箇所 | 版 | 状態 |
| --- | --- | --- | --- |
| 関係者が価値を置く情報や機能も資産に含む | [NIST Glossary, Asset](https://csrc.nist.gov/glossary/term/asset) の関係者にとっての価値を扱う定義 | オンライン版 | 照合済み |
| 機密性、完全性、可用性の三つの保護目的 | [NIST FIPS 199, Security Objectives](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf) | 2004年2月版、本文2頁 | 照合済み |
| セッションと利用者の関係 | [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) 冒頭の定義 | オンライン版 | 照合済み |
