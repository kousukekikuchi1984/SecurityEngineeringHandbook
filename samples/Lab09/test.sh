#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
env -u NODE_TEST_CONTEXT node --test lab.test.mjs
