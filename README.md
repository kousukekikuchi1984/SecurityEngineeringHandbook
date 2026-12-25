# Security Engineering Handbook

請求書の番号を受け取ったとき、その人に請求書を見せてよいと誰が判断するのでしょうか。架空のサービスを題材に、設計図から守る対象を見つけ、実装やテスト、復旧の判断までたどる日本語の教科書です。

Webアプリの開発経験があれば始められます。セキュリティの予備知識は要りません。現在は設計段階（M0）で、記事はすべて未執筆です。

## 最初の読み方

1. [構成A](architectures/A.md)の矢印を追い、利用者とデータベースの間で誰が何を確認するか探してください。
2. [第00章](handbook/00-fundamentals/README.md)で、最初の到達目標と照らし合わせます。[用語集](glossary/README.md)からも戻れます。
3. [全体目次](CURRICULUM.md)を番号順に進みます。学習記録を残す場合は[個人用の表](exercises/progress.md)を手元にコピーしてください。

## 調べたいことから探す

- 技術やプロトコルは[章別のテーマ](CURRICULUM.md)、システムの構成は[5つの設計図](architectures/README.md)から探せます。
- [攻撃の対象](attack-catalog/README.md#対象別)・[被害の種類](attack-catalog/README.md#影響別)・[原因](attack-catalog/README.md#原因別)から関連する記事の計画を引けます。
- [防御策](docs/controls.md)・[公表された事故の事例研究](case-studies/README.md)・[演習](exercises/README.md)にも入口を設けています。

## 執筆に参加する

[ロードマップ](ROADMAP.md) · [執筆手順と検査](CONTRIBUTING.md) · [資料台帳](references/README.md) · [安全上の報告](SECURITY.md)

ライセンスと公開条件は未決定です。
