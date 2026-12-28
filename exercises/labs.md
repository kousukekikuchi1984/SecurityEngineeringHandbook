# 実践編　16の実験

最初の一件には Lab 04 がおすすめです。二つの端末を思い浮かべ、片方でログアウトした直後にもう片方が使えるかを予想します。試験を実行したら、予想と違った条件を一つ選んで、どこで判断が変わったか説明してみてください。

## 実行前の準備

[教材リポジトリ](https://github.com/kousukekikuchi1984/SecurityEngineeringHandbook)を手元に用意し、ルートで Bash を使います。例として Lab 04 を実行する手順を示します。

```bash
node --version
bash samples/Lab04/test.sh
```

標準の環境は Linux または macOS と Node.js 24 です。個別の実験に npm の依存パッケージは不要です。Lab 08 と 10 はそれぞれ PostgreSQL と Docker を使います。各ページで「Lab」と番号を探してください。Lab 01 のディレクトリ名だけは記事番号に合わせて OS-004 です。

## どの判断を試すか

| Lab | 掲載先 | bash samples/ に続く部分 | 必要な環境 |
| --- | --- | --- | --- |
| 01 | [読み取り専用の原本が見つからなくなる理由](part-1.md) | OS-004/test.sh | Node.js、一般ユーザー |
| 02 | [TLSを終端する二つの区間](part-2.md) | Lab02/test.sh | Node.js、OpenSSL 3 |
| 03 | [鍵を切り替えても古い原本を読めるか](part-3.md) | Lab03/test.sh | Node.js |
| 04 | [一台のログアウトと全端末の失効](part-4.md) | Lab04/test.sh | Node.js |
| 05 | [役割に担当範囲を加える](tenant.md) | Lab05/test.sh | Node.js |
| 06 | [ブラウザへ送る制約を応答ごとに調べる](part-5.md) | Lab06/test.sh | Node.js、ループバック通信 |
| 07 | [他社の同じ番号を更新しない](part-6.md) | Lab07/test.sh | Node.js 内蔵SQLite |
| 08 | [行レベルセキュリティで企業を分ける](part-7.md) | Lab08/test.sh | PostgreSQL 16 以降、一般ユーザー |
| 09 | [承認と通知予約を一緒に確定する](part-11.md) | Lab09/test.sh | Node.js 内蔵SQLite |
| 10 | [コンテナの書き込み先を限定する](part-9.md) | Lab10/test.sh | Go、Docker、実行の指定 |
| 11 | [署名が正しくても配備を止める条件](part-10.md) | Lab11/test.sh | Node.js |
| 12 | [監視対象の分母と登録外への出力](part-12.md) | Lab12/test.sh | Node.js |
| 13 | [バックアップの復元後に削除を反映する](part-8.md) | Lab13/test.sh | Node.js 内蔵SQLite |
| 14 | [提案の変更と承認の使い回しを拒否する](part-13.md) | Lab14/test.sh | Node.js |
| 15 | [要約の版と承認の不変条件を検査する](part-15.md) | Lab15/test.sh | Node.js |
| 16 | [「最悪の一日」の再開判断を再現する](worst-day-review.md) | Lab16/test.sh | Node.js |

## 合格と未実行を見分ける

Lab 01 はroot で実行すると試験を省きます。Lab 08 はサーバー用のコマンドが必要です。Lab 10 は手元の Docker を使うため、実行する場合だけシェルで次のように指定します。

```bash
LAB10_DOCKER=1 bash samples/Lab10/test.sh
```

出力に SKIP やスキップ件数があれば、その条件を確認できたとは言えません。Lab 08 は所属企業の変更を拒否した記録と最後の二行、Lab 10 は二回の起動で出力先の書き込み結果が変わることまで確認します。

## 組み合わせて学ぶ

- **認可**　Lab 05 で役割の限界を確認し、07 と 08 でアプリとデータベースがそれぞれ何を拒否するか比べます。
- **通知**　Lab 09 で予約の重複を防ぎ、14 と 15 で人が承認した内容を守れるか確認します。
- **復旧**　Lab 12 と 13 の後で[最悪の一日](worst-day.md)に取り組んでください。自分で判断を記録してから解答ページの Lab 16 を開きます。

[演習一覧](README.md) · [学習記録](progress.md)
