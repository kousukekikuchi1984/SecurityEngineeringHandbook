# Security Engineering Handbook

請求書の番号を受け取ったとき、その人に請求書を見せてよいと誰が判断するのでしょうか。架空のサービスを題材に、設計図から守る対象を見つけ、実装やテスト、復旧の判断までたどる日本語の教科書です。

Webアプリの開発経験があれば始められます。セキュリティの予備知識は要りません。全16章・110記事の[初版 v1.0.0](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook/releases/tag/v1.0.0)です。各章の演習と総合演習には、解答例と採点基準があります。

## 最初の読み方

1. [構成A](architectures/A.md)の矢印を追い、利用者とデータベースの間で誰が何を確認するか探してください。
2. [資産と保護の目的](handbook/00-fundamentals/FUND-001.md)を読み、最後の3問に答えてみましょう。[用語集](glossary/README.md)からも戻れます。
3. [全体目次](CURRICULUM.md)を番号順に進みます。学習記録を残す場合は[個人用の表](exercises/progress.md)を手元にコピーしてください。

## 調べたいことから探す

- [実践編　16の実験](exercises/labs.md)から、手元の環境で試せる課題を選べます。
- 技術やプロトコルは[章別のテーマ](CURRICULUM.md)、システムの構成は[5つの設計図](architectures/README.md)から探せます。
- [攻撃の対象](attack-catalog/README.md#対象別)・[被害の種類](attack-catalog/README.md#影響別)・[原因](attack-catalog/README.md#原因別)から関連記事を引けます。
- [基礎の到達度を確かめる](docs/coverage.md)では、外部標準や設計原則に沿って復習できます。
- [防御策](docs/controls.md)・[公表された事故の事例研究](case-studies/README.md)・[演習](exercises/README.md)にも入口を設けています。
- [補論「サイバー犯罪の経済学」](docs/cybercrime-economics.md)では、犯罪市場が成り立つ理由と防御投資の効果を、公開された取引記録や被害統計から考えます。

## 目的に合わせて読む

- 企業をまたぐ閲覧を防ぎたいときは、[主体](handbook/00-fundamentals/FUND-002.md)から[認可漏れ](handbook/06-api-security/API-007.md)、[保存先での制限](handbook/07-data-security/DATA-002.md)へ進みます。
- 本番に届く変更を確認するなら、[構成D](architectures/D.md)を開き、[配備の身元](handbook/10-supply-chain/SC-004.md)と[成果物の照合](handbook/10-supply-chain/SC-007.md)を比べます。
- 全体を復習するときは、[公式報告の読解](handbook/15-synthesis/LAB-001.md)から[設計の総合演習](exercises/part-15.md)へ進みます。最後に[最悪の一日](exercises/worst-day.md)で、月末の復旧会議を指揮してください。

## 執筆に参加する

[初版の変更記録とレビュー手順](docs/first-edition.md) · [記事別の確認表](docs/review-index.md)

[ロードマップ](ROADMAP.md) · [執筆手順と検査](CONTRIBUTING.md) · [資料台帳](references/README.md) · [安全上の報告](SECURITY.md)

## ライセンス

本書の文章、図表、演習、解答には [CC BY 4.0](LICENSE-CC-BY-4.0) を、サンプルコードと開発用スクリプト、CI 設定には [MIT License](LICENSE-MIT) を適用します。第三者の資料には各権利者の条件が適用されます。

[適用範囲](LICENSE)と[出典の表示例、AI の利用方針、免責事項](NOTICE.md)をご覧ください。
