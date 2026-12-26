#!/usr/bin/env bash
set -eu
# コンパイル時に全組み合わせを検査する。実行ファイルや外部ライブラリは不要。
tmp=$(mktemp -d)
trap 'rm -f "$tmp/model.rmeta"; rmdir "$tmp"' EXIT
rustc --edition=2021 --crate-type lib --emit=metadata model.rs -o "$tmp/model.rmeta"
