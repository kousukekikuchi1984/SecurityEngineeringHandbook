#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export LAB_DIR
LAB_DIR=$(mktemp -d)
trap 'rm -rf "$LAB_DIR"' EXIT
for name in edge app; do
  openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes -days 1 \
    -subj "/CN=$name.test" -addext "subjectAltName=DNS:$name.test" \
    -keyout "$LAB_DIR/$name.key" -out "$LAB_DIR/$name.crt"
done
env -u NODE_TEST_CONTEXT node --test lab.test.mjs
