#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
env -u NODE_TEST_CONTEXT node --test permissions.test.mjs
